// The reads VODA shares with other agent sites, through its action bridge.
// The bridge loads this file in a hidden frame on this site's origin, which has no page.
import { VodaData } from "../js/voda-data.js";

/**
 * Shares VODA's public water data with any agent site. It returns only what the public
 * page shows: open river-model data, norms and snow depth. Nothing about visitors.
 */
class BridgeActions {
  /** Every site: this read returns only public data the page shows. */
  static EVERY_SITE = ["*"];

  /**
   * Register the shared reads.
   *
   * :param actions: The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    actions.register({
      name: "get_water_status",
      description: "Read VODA's live water picture for Central Asia: every station's river flow (m³/s), its 15-year norm and % of norm on the latest day, the Aral basin total, mountain snow depth and the data sources. Changes nothing. Call it before answering about rivers, water or snow in Central Asia.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: BridgeActions.readState,
    });
  }

  /**
   * Load the latest data from the open APIs, as a fresh page would.
   *
   * :return: A promise of the basin figure, stations, snow and sources.
   */
  static async readState() {
    const [rivers, snow] = await Promise.all([VodaData.loadRivers(), VodaData.loadSnow().catch(() => "unavailable")]);
    const latest = rivers.dates[rivers.dates.length - 1];
    const sum = VodaData.summary(rivers.stations, latest);
    return {
      today: new Date().toISOString().slice(0, 10),
      latest_date: latest,
      aral_basin_pct_of_norm: sum.aral_basin_pct_of_norm,
      below_norm: `${sum.below_norm} of ${rivers.stations.length} stations`,
      stations: sum.stations,
      snow: snow,
      status_rule: "normal 75–160% of norm; watch 50–75% or 160–250%; alert under 50% or over 250%",
      sources: VodaData.SOURCES,
      page: new URL("../index.html", import.meta.url).href,
    };
  }
}

// The bridge calls the module's registerActions export.
export const registerActions = BridgeActions.registerActions;
