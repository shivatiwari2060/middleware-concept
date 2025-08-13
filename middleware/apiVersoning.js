const urlVersoning = (version) => (req, res, next) => {
  if (req.path.startsWith(`/api/${version}`)) {
    next();
  } else {
    return res.status(404).json({
      success: false,
      error: "API version is not found",
    });
  }
};

const headerVersoning = (version) => (req, res, next) => {
  if (req.get("Accept-version") === version) {
    next();
  } else {
    return res.status(404).json({
      success: false,
      error: "API version is not found",
    });
  }
};

const contentTypeVersoning = (version) => (req, res, next) => {
  const contentType = req.get("Content-Type");
  if (
    contentType &&
    contentType.includes(`application/vnd.api.${version} +json`)
  ) {
    next();
  } else {
    return res.status(404).json({
      success: false,
      error: "API version is not found",
    });
  }
};
module.exports = {
  urlVersoning,
  headerVersoning,
  contentTypeVersoning,
};
