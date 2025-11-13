/**
 * Filters - Built-in Liquid filters
 * All standard Liquid filters implementation
 */

export const filters = {
  // String filters
  upcase: (str) => String(str).toUpperCase(),
  downcase: (str) => String(str).toLowerCase(),

  capitalize: (str) => {
    str = String(str);
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  },

  strip: (str) => String(str).trim(),
  lstrip: (str) => String(str).replace(/^\s+/, ''),
  rstrip: (str) => String(str).replace(/\s+$/, ''),

  strip_html: (str) => String(str).replace(/<[^>]*>/g, ''),
  strip_newlines: (str) => String(str).replace(/\n/g, ''),

  truncate: (str, length = 50, ellipsis = '...') => {
    str = String(str);
    if (str.length <= length) return str;
    return str.substring(0, length - ellipsis.length) + ellipsis;
  },

  truncatewords: (str, words = 15, ellipsis = '...') => {
    const wordArray = String(str).split(/\s+/);
    if (wordArray.length <= words) return str;
    return wordArray.slice(0, words).join(' ') + ellipsis;
  },

  split: (str, separator = ' ') => String(str).split(separator),

  replace: (str, search, replace) => {
    return String(str).split(search).join(replace);
  },

  replace_first: (str, search, replace) => {
    return String(str).replace(search, replace);
  },

  remove: (str, remove) => {
    return String(str).split(remove).join('');
  },

  remove_first: (str, remove) => {
    return String(str).replace(remove, '');
  },

  append: (str, suffix) => String(str) + String(suffix),
  prepend: (str, prefix) => String(prefix) + String(str),

  newline_to_br: (str) => String(str).replace(/\n/g, '<br>'),

  escape: (str) => {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },

  escape_once: (str) => {
    return filters.escape(String(str).replace(/&(amp|lt|gt|quot|#39);/g, (match, entity) => {
      const entities = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" };
      return entities[entity] || match;
    }));
  },

  url_encode: (str) => encodeURIComponent(String(str)),
  url_decode: (str) => decodeURIComponent(String(str)),

  // Array filters
  join: (arr, separator = ' ') => {
    if (!Array.isArray(arr)) return arr;
    return arr.join(separator);
  },

  first: (arr) => {
    if (Array.isArray(arr)) return arr[0];
    if (typeof arr === 'string') return arr[0];
    return arr;
  },

  last: (arr) => {
    if (Array.isArray(arr)) return arr[arr.length - 1];
    if (typeof arr === 'string') return arr[arr.length - 1];
    return arr;
  },

  concat: (arr1, arr2) => {
    if (!Array.isArray(arr1)) arr1 = [arr1];
    if (!Array.isArray(arr2)) arr2 = [arr2];
    return arr1.concat(arr2);
  },

  map: (arr, property) => {
    if (!Array.isArray(arr)) return arr;
    return arr.map(item => {
      if (typeof item === 'object' && item !== null) {
        return item[property];
      }
      return item;
    });
  },

  where: (arr, property, value) => {
    if (!Array.isArray(arr)) return arr;
    return arr.filter(item => {
      if (typeof item === 'object' && item !== null) {
        return item[property] === value;
      }
      return false;
    });
  },

  uniq: (arr) => {
    if (!Array.isArray(arr)) return arr;
    return [...new Set(arr)];
  },

  reverse: (arr) => {
    if (Array.isArray(arr)) return [...arr].reverse();
    if (typeof arr === 'string') return arr.split('').reverse().join('');
    return arr;
  },

  sort: (arr, property) => {
    if (!Array.isArray(arr)) return arr;
    const sorted = [...arr];

    if (property) {
      sorted.sort((a, b) => {
        const aVal = a[property];
        const bVal = b[property];
        if (aVal < bVal) return -1;
        if (aVal > bVal) return 1;
        return 0;
      });
    } else {
      sorted.sort();
    }

    return sorted;
  },

  sort_natural: (arr, property) => {
    if (!Array.isArray(arr)) return arr;
    const sorted = [...arr];

    sorted.sort((a, b) => {
      const aVal = property ? String(a[property]) : String(a);
      const bVal = property ? String(b[property]) : String(b);
      return aVal.localeCompare(bVal, undefined, { numeric: true, sensitivity: 'base' });
    });

    return sorted;
  },

  size: (value) => {
    if (Array.isArray(value)) return value.length;
    if (typeof value === 'string') return value.length;
    if (typeof value === 'object' && value !== null) return Object.keys(value).length;
    return 0;
  },

  compact: (arr) => {
    if (!Array.isArray(arr)) return arr;
    return arr.filter(item => item !== null && item !== undefined);
  },

  // Math filters
  plus: (num, operand) => Number(num) + Number(operand),
  minus: (num, operand) => Number(num) - Number(operand),
  times: (num, operand) => Number(num) * Number(operand),
  divided_by: (num, operand) => Number(num) / Number(operand),
  modulo: (num, operand) => Number(num) % Number(operand),

  abs: (num) => Math.abs(Number(num)),
  ceil: (num) => Math.ceil(Number(num)),
  floor: (num) => Math.floor(Number(num)),
  round: (num, precision = 0) => {
    const multiplier = Math.pow(10, precision);
    return Math.round(Number(num) * multiplier) / multiplier;
  },

  // Date filters
  date: (value, format = '%Y-%m-%d') => {
    let date;

    if (value === 'now' || value === 'today') {
      date = new Date();
    } else if (value instanceof Date) {
      date = value;
    } else {
      date = new Date(value);
    }

    if (isNaN(date.getTime())) return value;

    // Simple date formatting
    const pad = (num) => String(num).padStart(2, '0');
    const months = ['January', 'February', 'March', 'April', 'May', 'June',
                   'July', 'August', 'September', 'October', 'November', 'December'];
    const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const shortDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return format
      .replace('%Y', date.getFullYear())
      .replace('%y', String(date.getFullYear()).slice(-2))
      .replace('%m', pad(date.getMonth() + 1))
      .replace('%B', months[date.getMonth()])
      .replace('%b', shortMonths[date.getMonth()])
      .replace('%d', pad(date.getDate()))
      .replace('%e', date.getDate())
      .replace('%A', days[date.getDay()])
      .replace('%a', shortDays[date.getDay()])
      .replace('%H', pad(date.getHours()))
      .replace('%I', pad(date.getHours() % 12 || 12))
      .replace('%M', pad(date.getMinutes()))
      .replace('%S', pad(date.getSeconds()))
      .replace('%p', date.getHours() >= 12 ? 'PM' : 'AM');
  },

  // Other filters
  default: (value, defaultValue) => {
    if (value === null || value === undefined || value === false || value === '') {
      return defaultValue;
    }
    return value;
  },

  money: (value, currency = '$') => {
    const num = Number(value);
    if (isNaN(num)) return value;
    return currency + num.toFixed(2);
  }
};
