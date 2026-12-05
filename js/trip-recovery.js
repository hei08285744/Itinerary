(function (root) {
  function equal(left, right) {
    if (left === right) return true;
    if (!left || !right || typeof left !== 'object' || typeof right !== 'object') return false;
    if (Array.isArray(left) !== Array.isArray(right)) return false;
    const leftKeys = Object.keys(left).sort();
    const rightKeys = Object.keys(right).sort();
    return leftKeys.length === rightKeys.length
      && leftKeys.every((key, index) => key === rightKeys[index] && equal(left[key], right[key]));
  }

  function attachment(activity) {
    if (!activity?.attachmentBase64) return null;
    return {
      url: activity.attachmentBase64,
      storagePath: activity.attachmentStoragePath || '',
      fileType: activity.attachmentFileType || '',
      fileName: activity.attachmentFileName || '',
    };
  }

  function merge(local, cloud, choices = {}) {
    const conflicts = [];
    const attachmentFields = new Set([
      'attachmentBase64', 'attachmentStoragePath', 'attachmentFileType', 'attachmentFileName', 'recoveredAttachments',
    ]);

    function choose(left, right, path) {
      const key = JSON.stringify(path);
      conflicts.push({ key, path, local: left, cloud: right, choice: choices[key] || '' });
      return choices[key] === 'local' ? left : right;
    }

    function mergeValue(left, right, path) {
      if (left === undefined) return right;
      if (right === undefined) return left;
      if (equal(left, right)) return right;
      if (Array.isArray(left) && Array.isArray(right)) {
        const identifiable = (items) => items.every((item) => item && typeof item === 'object'
          && !Array.isArray(item) && typeof item.id === 'string' && item.id)
          && new Set(items.map((item) => item.id)).size === items.length;
        if (identifiable(left) && identifiable(right)) {
          const localById = new Map(left.map((item) => [item.id, item]));
          const cloudIds = new Set(right.map((item) => item.id));
          return [
            ...right.map((item) => localById.has(item.id)
              ? mergeValue(localById.get(item.id), item, [...path, item.id])
              : item),
            ...left.filter((item) => !cloudIds.has(item.id)),
          ];
        }
        return choose(left, right, path);
      }
      if (left && right && typeof left === 'object' && typeof right === 'object'
        && !Array.isArray(left) && !Array.isArray(right)) {
        const isActivity = path.length === 2 && path[0] === 'activities';
        const result = {};
        const keys = new Set([...Object.keys(right), ...Object.keys(left)]);
        for (const key of keys) {
          if (isActivity && attachmentFields.has(key)) continue;
          Object.defineProperty(result, key, {
            value: mergeValue(left[key], right[key], [...path, key]),
            enumerable: true, configurable: true, writable: true,
          });
        }
        if (isActivity) {
          const localAttachment = attachment(left);
          const cloudAttachment = attachment(right);
          const primary = cloudAttachment || localAttachment;
          if (primary) {
            result.attachmentBase64 = primary.url;
            result.attachmentStoragePath = primary.storagePath;
            result.attachmentFileType = primary.fileType;
            result.attachmentFileName = primary.fileName;
          }
          const recovered = [
            ...(Array.isArray(right.recoveredAttachments) ? right.recoveredAttachments : []),
            ...(Array.isArray(left.recoveredAttachments) ? left.recoveredAttachments : []),
          ];
          if (localAttachment && cloudAttachment && localAttachment.url !== cloudAttachment.url) {
            recovered.push(localAttachment);
          }
          const seen = new Set();
          result.recoveredAttachments = recovered.filter((item) => {
            const key = item?.storagePath || item?.url;
            if (!key || key === primary?.storagePath || key === primary?.url || seen.has(key)) return false;
            seen.add(key);
            return true;
          });
        }
        return result;
      }
      return choose(left, right, path);
    }

    return { state: mergeValue(local, cloud, []), conflicts };
  }

  const api = { equal, merge };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.tripRecovery = api;
})(typeof window !== 'undefined' ? window : globalThis);
