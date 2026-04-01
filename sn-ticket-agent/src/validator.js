require('dotenv').config();

const urgencyMap = {
  '1': '1', 'high': '1',
  '2': '2', 'medium': '2',
  '3': '3', 'low': '3'
};

function validateAndBuildIncidentBody(input) {
  const errors = [];

  if (!input.short_description || typeof input.short_description !== 'string') {
    errors.push('short_description is required and must be a string');
  }

  if (!input.description || typeof input.description !== 'string') {
    errors.push('description is required and must be a string');
  }

  let rawUrgency = input.urgency !== undefined ? String(input.urgency).toLowerCase() : process.env.SN_DEFAULT_URGENCY || '3';
  let urgency = urgencyMap[rawUrgency];

  if (!urgency) {
    errors.push('urgency must be 1, 2, 3 or High, Medium, Low');
  }

  if (errors.length > 0) {
    const err = new Error('Validation error');
    err.details = errors;
    throw err;
  }

  // Minimal fields for incident creation in many setups[web:2][web:50]
  const body = {
    short_description: input.short_description,
    description: input.description,
    urgency: urgency,
    contact_type: input.contact_type || 'self-service'
  };

  if (input.category) body.category = input.category;
  if (input.subcategory) body.subcategory = input.subcategory;
  if (input.caller_id) body.caller_id = input.caller_id;

  return body;
}

module.exports = {
  validateAndBuildIncidentBody
};
