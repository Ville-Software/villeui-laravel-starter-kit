/**
 * Profile Settings Tab Page (`vuiapp.pages.settings.Profile` inside `Part: app.SettingsView`).
 */
ville.Class.define("vuiapp.pages.settings.Profile", {
  extend: ville.ui.tabview.Page,
  include: [vuiapp.pages.MPage],

  construct() {
    const pageName = "Profile settings";
    this.base(arguments, "Profile");

    this.setPageName(pageName);
    this.setComponentName("settings.Profile");
    this.setPageUrl("/settings/profile");

    const routing = ville.core.Init.getApplication().getRouting();
    const authUser = routing.getCurrentPage()?.props?.auth?.user || {
      name: "",
      email: ""
    };

    const formStack = new ville.ui.core.Box("div");
    formStack.addClass("vui-settings-form");

    const heading = new ville.ui.typography.Title("Profile information", 3);
    heading.setStyles({ fontSize: "1rem", fontWeight: "600", margin: "0" });
    const sub = new ville.ui.typography.Text("Update your name and email address");
    sub.setStyles({ color: "var(--vui-text-secondary)", fontSize: "0.875rem", margin: "0" });

    const form = new ville.ui.form.Form();

    const nameField = new ville.ui.form.TextField(authUser.name || "");
    nameField.setPlaceholder("Full name");
    nameField.set({ required: true });
    nameField.setAutoComplete("name");
    form.add(nameField, "Name", null, "name");

    const emailField = new ville.ui.form.TextField(authUser.email || "");
    emailField.setPlaceholder("Email address");
    emailField.set({ required: true });
    emailField.getContentElement().setAttribute("type", "email");
    emailField.setAutoComplete("email");
    form.add(emailField, "Email address", null, "email");

    const saveBtn = new ville.ui.form.Button("Save").set({ variant: "filled" });
    form.addButton(saveBtn, { type: "submit" });

    const formRenderer = new ville.ui.form.renderer.Single(form, {
      buttonAlign: "start"
    });

    form.addListener(
      "submit",
      () => {
        routing.getRouter().visit("/settings/profile", {
          method: "patch",
          data: {
            name: nameField.getValue(),
            email: emailField.getValue()
          }
        });
      },
      this
    );

    formStack.add(heading, sub, formRenderer);
    this.add(formStack);
  }
});
