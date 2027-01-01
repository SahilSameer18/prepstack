const express = require("express");
const auth = require("../auth/auth.middleware");
const validate = require("../../shared/http/validate.middleware");
const { planTickLimiter } = require("../../shared/http/rateLimit.middleware");
const controller = require("./thinking.controller");
const {
  idSchema,
  startSchema,
  patchSchema,
  updateSchema,
} = require("./thinking.validators");

const router = express.Router();
router.use((req, res, next) => { res.set('Cache-Control', 'private, no-store'); next(); });
router.use(auth);
router.get("/progress", controller.progress);
router.get("/recommendations", controller.recommendations);
router.post(
  "/attempts",
  planTickLimiter,
  validate(startSchema),
  controller.start,
);
router.get(
  "/attempts/:attemptId",
  validate(idSchema, "params"),
  controller.read,
);
router.patch(
  "/attempts/:attemptId",
  planTickLimiter,
  validate(idSchema, "params"),
  validate(patchSchema),
  controller.patch,
);
router.post(
  "/attempts/:attemptId/complete",
  planTickLimiter,
  validate(idSchema, "params"),
  validate(updateSchema),
  controller.complete,
);

module.exports = router;
