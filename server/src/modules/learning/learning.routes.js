const express = require('express');
const auth = require('../auth/auth.middleware');
const validate = require('../../shared/http/validate.middleware');
const { getEvidence } = require('./learning.controller');
const { evidenceQuerySchema } = require('./learning.validators');

const router = express.Router();
router.use(auth);

// Read-only until module-specific trusted producers ship. Learners cannot forge test-checked results.
router.get('/evidence', validate(evidenceQuerySchema, 'query'), getEvidence);

module.exports = router;
