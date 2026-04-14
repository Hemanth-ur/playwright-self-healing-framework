let summary = {
  passed: 0,
  failed: 0,
  healed: 0,
  healingDetails: {}
};

function trackHeal(name) {
  summary.healed++;

  if (!summary.healingDetails[name]) {
    summary.healingDetails[name] = 0;
  }

  summary.healingDetails[name]++;
}

function updateStatus(status) {
  summary[status]++;
}

function getSummary() {
  return summary;
}

module.exports = { trackHeal, updateStatus, getSummary };