const commonPasswords = [
  '123456',
  '123456789',
  '12345678',
  '111111',
  '000000',
  'password',
  'qwerty',
  'abc123',
  'admin',
  'admin123',
  'root',
  'root123',
  'test123',
  'letmein',
  'welcome',
  'iloveyou',
  '123123',
  '1qaz2wsx'
];

function hasSequentialNumbers(password) {
  const sequences = [
    '0123456789',
    '9876543210'
  ];

  return sequences.some(sequence => {
    for (let i = 0; i <= sequence.length - 4; i++) {
      if (password.includes(sequence.slice(i, i + 4))) {
        return true;
      }
    }
    return false;
  });
}

function hasKeyboardSequence(password) {
  const lower = password.toLowerCase();
  const keyboardSequences = [
    'qwertyuiop',
    'asdfghjkl',
    'zxcvbnm',
    '1qaz2wsx',
    'qazwsx'
  ];

  return keyboardSequences.some(sequence => {
    for (let i = 0; i <= sequence.length - 4; i++) {
      if (lower.includes(sequence.slice(i, i + 4))) {
        return true;
      }
    }
    return false;
  });
}

function hasRepeatedCharacters(password) {
  return /(.)\1{3,}/.test(password);
}

function isSimilarToUsername(username, password) {
  if (!username || !password) {
    return false;
  }

  const lowerUsername = username.toLowerCase();
  const lowerPassword = password.toLowerCase();

  return lowerPassword.includes(lowerUsername) || lowerUsername.includes(lowerPassword);
}

function calculateRiskLevel(score) {
  if (score >= 70) {
    return 'high';
  }

  if (score >= 35) {
    return 'medium';
  }

  if (score > 0) {
    return 'low';
  }

  return 'safe';
}

function getRiskText(level) {
  const map = {
    high: '高风险',
    medium: '中风险',
    low: '低风险',
    safe: '未发现明显弱口令风险'
  };

  return map[level] || '未知';
}

function checkPassword(username, password) {
  const reasons = [];
  let score = 0;

  if (!password) {
    return {
      level: 'high',
      levelText: '高风险',
      score: 100,
      reasons: ['密码不能为空。'],
      suggestions: ['请设置一个不为空的密码。']
    };
  }

  const lowerPassword = password.toLowerCase();

  if (password.length < 8) {
    score += 25;
    reasons.push('密码长度少于 8 位。');
  }

  if (commonPasswords.includes(lowerPassword)) {
    score += 40;
    reasons.push('密码属于常见弱口令。');
  }

  if (/^\d+$/.test(password)) {
    score += 25;
    reasons.push('密码只包含数字。');
  }

  if (/^[a-zA-Z]+$/.test(password)) {
    score += 20;
    reasons.push('密码只包含字母。');
  }

  if (hasSequentialNumbers(password)) {
    score += 20;
    reasons.push('密码包含连续数字。');
  }

  if (hasKeyboardSequence(password)) {
    score += 20;
    reasons.push('密码包含常见键盘连续字符。');
  }

  if (hasRepeatedCharacters(password)) {
    score += 20;
    reasons.push('密码包含连续重复字符。');
  }

  if (isSimilarToUsername(username, password)) {
    score += 25;
    reasons.push('密码与用户名过于相似。');
  }

  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSymbol = /[^a-zA-Z0-9]/.test(password);
  const typeCount = [hasLower, hasUpper, hasNumber, hasSymbol].filter(Boolean).length;

  if (typeCount <= 1) {
    score += 15;
    reasons.push('密码字符类型较单一。');
  }

  score = Math.min(score, 100);
  const level = calculateRiskLevel(score);

  const suggestions = [];

  if (password.length < 8) {
    suggestions.push('建议密码长度不少于 8 位。');
  }

  if (typeCount < 3) {
    suggestions.push('建议组合使用大小写字母、数字和符号。');
  }

  if (commonPasswords.includes(lowerPassword) || isSimilarToUsername(username, password)) {
    suggestions.push('避免使用常见密码，也不要直接使用用户名、手机号、生日等信息作为密码。');
  }

  if (suggestions.length === 0) {
    suggestions.push('当前未发现明显弱口令特征，仍建议定期更换重要账号密码。');
  }

  return {
    level,
    levelText: getRiskText(level),
    score,
    reasons: reasons.length > 0 ? reasons : ['未发现明显弱口令特征。'],
    suggestions
  };
}

module.exports = {
  checkPassword
};
