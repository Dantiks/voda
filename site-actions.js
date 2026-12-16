// Registers VODA's page operations with the agent runtime.
// agent-manifest.json loads this module through "actions.module". Only the names in
// "actions.agentTools" become model tools, called website_<name>.
import { App } from "./js/app.js";
import { VodaData } from "./js/voda-data.js";

/**
 * Describes the VODA page's operations as actions the agent can call. Each one wraps a
 * method of App.page, the same methods the page's own map, slider and buttons use.
 */
class SiteActions {
  static IDS = VodaData.stationIds();

  /**
   * Register every site action with the runtime.
   *
   * :param actions: The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    actions.register({
      name: "get_water_status",
      description: "Read the live water picture shown on the VODA page: every station's river flow (m³/s), its 15-year norm for that day and % of norm, the Aral basin total, snow depth in the mountains, the date shown and the dates available, the open alerts in the chosen language, and the data sources. Call it before answering any question about rivers, water, snow or alerts, and again in each turn that needs it: the visitor can also use the page. Changes nothing.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: SiteActions.getStatus,
    });
    actions.register({
      name: "get_station_history",
      description: "Read one station's daily river flow and norm for the last ~90 days, for trends and comparisons. Use a station id from website_get_water_status. Changes nothing.",
      effect: "read",
      inputSchema: {
        type: "object", additionalProperties: false, required: ["stationId"],
        properties: { stationId: { type: "string", enum: SiteActions.IDS, description: "Station id, such as VD-08, from website_get_water_status." } },
      },
      execute: SiteActions.history,
    });
    actions.register({
      name: "show_station",
      description: "Select a station on the page: the map flies to it and the right panel shows its flow chart. Call it only when the visitor asks to see or open a station or river. The visitor can pick another one on the map.",
      effect: "write",
      inputSchema: {
        type: "object", additionalProperties: false, required: ["stationId"],
        properties: { stationId: { type: "string", enum: SiteActions.IDS, description: "Station id from website_get_water_status." } },
      },
      execute: SiteActions.showStation,
    });
    actions.register({
      name: "show_date",
      description: "Move the page's 90-day replay to one date, so the map, figures and alerts show that day. Call it only when the visitor asks to see a past day. The date must be between earliest_date and latest_date from website_get_water_status. The visitor can move the slider back.",
      effect: "write",
      inputSchema: {
        type: "object", additionalProperties: false, required: ["date"],
        properties: { date: { type: "string", format: "date", description: "Date as YYYY-MM-DD, within the range website_get_water_status gives." } },
      },
      execute: SiteActions.showDate,
    });
    actions.register({
      name: "set_alert_language",
      description: "Show the page's alerts in another language and return their text. local = each country's own language. KY Kyrgyz, UZ Uzbek, TJ Tajik, KZ Kazakh, TM Turkmen, RU Russian, EN English. Call it when the visitor asks for alerts in a language. The visitor can switch back with the chips.",
      effect: "write",
      inputSchema: {
        type: "object", additionalProperties: false, required: ["language"],
        properties: { language: { type: "string", enum: VodaData.LANGUAGES, description: "Language code." } },
      },
      execute: SiteActions.setLanguage,
    });
    actions.register({
      name: "set_theme",
      description: "Switch the page between the light and dark theme. Call it only when the visitor asks.",
      effect: "write",
      inputSchema: {
        type: "object", additionalProperties: false, required: ["theme"],
        properties: { theme: { type: "string", enum: ["light", "dark"], description: "light or dark." } },
      },
      execute: SiteActions.setTheme,
    });
  }

  static async getStatus() { await App.page.ready(); return App.page.getState(); }
  static async history(args) { await App.page.ready(); return App.page.stationHistory(args.stationId); }
  static async showStation(args) { await App.page.ready(); return App.page.showStation(args.stationId); }
  static async showDate(args) { await App.page.ready(); return App.page.setDate(args.date); }
  static async setLanguage(args) { await App.page.ready(); return App.page.setLanguage(args.language); }
  static setTheme(args) { return App.page.setTheme(args.theme); }
}

// The runtime calls the module's registerActions export.
export const registerActions = SiteActions.registerActions;
