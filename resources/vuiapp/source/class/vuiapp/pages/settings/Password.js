/**
 * Password Settings Tab Page (`vuiapp.pages.settings.Password` inside `Part: app.SettingsView`).
 */
ville.Class.define("vuiapp.pages.settings.Password", {
  extend: ville.ui.tabview.Page,
  include: [vuiapp.pages.MPage],

  construct() {
    const pageName = "Password settings";
    this.base(arguments, "Password");

    this.setPageName(pageName);
    this.setComponentName("settings.Password");
    this.setPageUrl("/settings/password");

    const routing = ville.core.Init.getApplication().getRouting();

    const formStack = new ville.ui.core.Box("div");
    formStack.addClass("vui-settings-form");

    const heading = new ville.ui.typography.Title("Update password", 3);
    heading.setStyles({ fontSize: "1rem", fontWeight: "600", margin: "0" });
    const sub = new ville.ui.typography.Text(
      "Ensure your account is using a long, random password to stay secure"
    );
    sub.setStyles({ color: "var(--vui-text-secondary)", fontSize: "0.875rem", margin: "0" });

    const authUserEmail = routing.getCurrentPage()?.props?.auth?.user?.email || "";
    const form = new ville.ui.form.Form();

    const currentPassword = new ville.ui.form.PasswordField();
    currentPassword.setPlaceholder("Current password");
    currentPassword.set({ required: true });
    currentPassword.setAutoComplete("current-password");
    const curInputGroup = new ville.ui.form.InputGroup(currentPassword, {
      variant: "primary",
      showPasswordToggle: true
    });
    form.add(curInputGroup, "Current password", null, "current_password");

    const newPassword = new ville.ui.form.PasswordField();
    newPassword.setPlaceholder("New password");
    newPassword.set({ required: true });
    newPassword.setAutoComplete("new-password");
    const newInputGroup = new ville.ui.form.InputGroup(newPassword, {
      variant: "primary",
      showPasswordToggle: true
    });
    form.add(newInputGroup, "New password", null, "password");

    const confirmPassword = new ville.ui.form.PasswordField();
    confirmPassword.setPlaceholder("Confirm password");
    confirmPassword.set({ required: true });
    confirmPassword.setAutoComplete("new-password");
    const confirmInputGroup = new ville.ui.form.InputGroup(confirmPassword, {
      variant: "primary",
      showPasswordToggle: true
    });
    form.add(confirmInputGroup, "Confirm password", null, "password_confirmation");

    const saveBtn = new ville.ui.form.Button("Save password").set({
      variant: "filled"
    });
    form.addButton(saveBtn, { type: "submit" });

    const formRenderer = new ville.ui.form.renderer.Single(form, {
      buttonAlign: "start",
      autocompleteUsername: authUserEmail || "user"
    });

    form.addListener(
      "submit",
      () => {
        routing.getRouter().visit("/settings/password", {
          method: "put",
          data: {
            current_password: currentPassword.getValue(),
            password: newPassword.getValue(),
            password_confirmation: confirmPassword.getValue()
          }
        });
      },
      this
    );

    formStack.add(heading, sub, formRenderer);
    this.add(formStack);
  }
});
