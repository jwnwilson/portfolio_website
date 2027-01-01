// CloudFront function (runtime cloudfront-js-2.0, event type: viewer request).
// Sends www.noel-wilson.co.uk to the same page on noel-wilson.co.uk.
// Each deploy publishes it with scripts/deployWwwRedirect.mjs, so don't edit it in the AWS console.
const WWW_HOST = 'www.noel-wilson.co.uk';
const MAIN_URL = 'https://noel-wilson.co.uk';

const toQueryString = (querystring) =>
  Object.keys(querystring)
    .map((name) =>
      (querystring[name].multiValue || [querystring[name]])
        .map((param) => (param.value ? `${name}=${param.value}` : name))
        .join('&')
    )
    .join('&');

function handler(event) {
  const request = event.request;
  if (request.headers.host.value !== WWW_HOST) return request;

  const query = toQueryString(request.querystring);
  return {
    statusCode: 301,
    statusDescription: 'Moved Permanently',
    headers: {
      location: { value: `${MAIN_URL}${request.uri}${query ? `?${query}` : ''}` },
    },
  };
}
