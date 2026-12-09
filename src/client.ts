import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Capacity } from "./resources/capacity.js";
import { Catalog } from "./resources/catalog.js";
import { Connections } from "./resources/connections.js";
import { ListOrders } from "./resources/list-orders.js";
import { Operations } from "./resources/operations.js";
import { Orders } from "./resources/orders.js";
import { Outposts } from "./resources/outposts.js";
import { Quotes } from "./resources/quotes.js";
import { S3Outposts } from "./resources/s3-outposts.js";
import { Sites } from "./resources/sites.js";
import { Tags } from "./resources/tags.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Outposts. 4 operation(s).
 */
export class AmazonOutpostsClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #capacity?: Capacity;
  #catalog?: Catalog;
  #connections?: Connections;
  #listOrders?: ListOrders;
  #operations?: Operations;
  #orders?: Orders;
  #outposts?: Outposts;
  #quotes?: Quotes;
  #s3Outposts?: S3Outposts;
  #sites?: Sites;
  #tags?: Tags;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_OUTPOSTS_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonOutpostsClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get capacity(): Capacity {
    return (this.#capacity ??= new Capacity(this.#rawClient, this.#servers, this.#auth));
  }

  get catalog(): Catalog {
    return (this.#catalog ??= new Catalog(this.#rawClient, this.#servers, this.#auth));
  }

  get connections(): Connections {
    return (this.#connections ??= new Connections(this.#rawClient, this.#servers, this.#auth));
  }

  get listOrders(): ListOrders {
    return (this.#listOrders ??= new ListOrders(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get orders(): Orders {
    return (this.#orders ??= new Orders(this.#rawClient, this.#servers, this.#auth));
  }

  get outposts(): Outposts {
    return (this.#outposts ??= new Outposts(this.#rawClient, this.#servers, this.#auth));
  }

  get quotes(): Quotes {
    return (this.#quotes ??= new Quotes(this.#rawClient, this.#servers, this.#auth));
  }

  get s3Outposts(): S3Outposts {
    return (this.#s3Outposts ??= new S3Outposts(this.#rawClient, this.#servers, this.#auth));
  }

  get sites(): Sites {
    return (this.#sites ??= new Sites(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }
}
