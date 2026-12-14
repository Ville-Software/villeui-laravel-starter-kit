/**
 * Auth Form Renderer (`vuiapp.components.form.renderer.LoginForm`).
 *
 * Thin starter-kit specialization of the canonical `ville.ui.form.renderer.Single`
 * defaulting to full-width (`buttonAlign: "stretch"`) auth-card submit actions.
 */
ville.Class.define("vuiapp.components.form.renderer.LoginForm", {
  extend: ville.ui.form.renderer.Single,

  construct(form, options) {
    const opts =
      options && typeof options === "object" && !options.toHashCode
        ? Object.assign({ buttonAlign: "stretch" }, options)
        : { buttonAlign: "stretch" };
    this.base(arguments, form, opts);
  }
});
