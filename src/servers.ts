import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultAwsOutpostsS3OutpostsApi: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://outposts.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAwsOutpostsS3OutpostsApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://s3-outposts.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultAwsOutpostsS3OutpostsApi: resolveBaseUrl(defaultAwsOutpostsS3OutpostsApiServer(options)),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultAwsOutpostsS3OutpostsApi: (subPath) => ({
      baseUrl: base.defaultAwsOutpostsS3OutpostsApi,
      subPath,
    }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: { region: serverSchemas.default.region.decode(options.serverOptions?.default?.region) },
  };
}

function defaultAwsOutpostsS3OutpostsApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAwsOutpostsS3OutpostsApi.baseUrl.decode(
      options.serverOptions?.defaultAwsOutpostsS3OutpostsApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAwsOutpostsS3OutpostsApi.region.decode(
        options.serverOptions?.defaultAwsOutpostsS3OutpostsApi?.region,
      ),
    },
  };
}
