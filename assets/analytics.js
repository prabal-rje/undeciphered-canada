// First-party PostHog analytics and session replay for undeciphered.ca.
(() => {
  const host = window.location.hostname;
  if (host !== "undeciphered.ca" && host !== "www.undeciphered.ca") return;
  if (window.posthog && window.posthog.__SV) return;

  const TOKEN = "phc_gJPJxkVzo57kBLbxMu84KXtmdGin1QaDWjifJ9I4kwY";
  const API_HOST = "/ph";
  const UI_HOST = "https://us.posthog.com";

  (function (t, e) {
    let o, n, p, r;
    if (!e.__SV) {
      window.posthog = e;
      e._i = [];
      e.init = function (i, s, a) {
        function g(target, method) {
          const parts = method.split(".");
          if (parts.length === 2) {
            target = target[parts[0]];
            method = parts[1];
          }
          target[method] = function () {
            target.push([method].concat(Array.prototype.slice.call(arguments, 0)));
          };
        }
        p = t.createElement("script");
        p.type = "text/javascript";
        p.crossOrigin = "anonymous";
        p.async = true;
        p.src = API_HOST + "/static/array.js";
        r = t.getElementsByTagName("script")[0];
        if (r && r.parentNode) r.parentNode.insertBefore(p, r);
        else (t.head || t.documentElement).appendChild(p);
        let u = e;
        if (typeof a !== "undefined") u = e[a] = [];
        else a = "posthog";
        u.people = u.people || [];
        u.toString = function (short) {
          let name = "posthog";
          if (a !== "posthog") name += "." + a;
          if (!short) name += " (stub)";
          return name;
        };
        u.people.toString = function () {
          return u.toString(1) + ".people (stub)";
        };
        o = (
          "init capture register register_once register_for_session unregister " +
          "opt_out_capturing has_opted_out_capturing opt_in_capturing reset " +
          "isFeatureEnabled getFeatureFlag getFeatureFlagPayload reloadFeatureFlags " +
          "group identify setPersonProperties resetPersonProperties " +
          "startSessionRecording stopSessionRecording sessionRecordingStarted " +
          "captureException alias"
        ).split(" ");
        for (n = 0; n < o.length; n++) g(u, o[n]);
        e._i.push([i, s, a]);
      };
      e.__SV = 1;
    }
  })(document, window.posthog || []);

  window.posthog.init(TOKEN, {
    api_host: API_HOST,
    ui_host: UI_HOST,
    person_profiles: "identified_only",
    autocapture: true,
    capture_pageview: true,
    capture_pageleave: true,
    disable_surveys: true,
    disable_session_recording: false,
  });
})();
