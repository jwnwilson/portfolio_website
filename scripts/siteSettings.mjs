// The CloudFront settings the site relies on. Any setting not mentioned here is left alone.
const NOT_FOUND_PAGE = { ResponsePagePath: "/404/index.html", ResponseCode: "404" };
// S3 can answer 403 or 404 for a missing page
const MISSING_PAGE_CODES = [403, 404];
const ERROR_CACHE_SECONDS = 10;

/** CloudFront's list format. */
export const listOf = (items) => ({ Quantity: items.length, Items: items });

/** Applies a change to the default behaviour and to any extra ones. */
export const mapBehaviours = (config, change) => {
  const others = config.CacheBehaviors?.Items ?? [];
  return {
    ...config,
    DefaultCacheBehavior: change(config.DefaultCacheBehavior),
    ...(others.length > 0 && { CacheBehaviors: listOf(others.map(change)) }),
  };
};

const secureAndCompress = (behaviour) => ({
  ...behaviour,
  ViewerProtocolPolicy:
    behaviour.ViewerProtocolPolicy === "https-only" ? "https-only" : "redirect-to-https",
  Compress: true,
});

const showNotFoundPage = (responses = []) => {
  const updated = responses.map((each) =>
    MISSING_PAGE_CODES.includes(each.ErrorCode) ? { ...each, ...NOT_FOUND_PAGE } : each
  );
  const added = MISSING_PAGE_CODES.filter((code) => !responses.some((each) => each.ErrorCode === code)).map(
    (code) => ({ ErrorCode: code, ...NOT_FOUND_PAGE, ErrorCachingMinTTL: ERROR_CACHE_SECONDS })
  );
  return listOf([...updated, ...added]);
};

export const applySiteSettings = (config) => ({
  ...mapBehaviours(config, secureAndCompress),
  CustomErrorResponses: showNotFoundPage(config.CustomErrorResponses?.Items),
});
