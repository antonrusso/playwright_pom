import { test } from "../fixtures/pom.fixture";

test("Git hub actions check", async ({ pm }) => {
    await pm.loginPage.openLoginPage();
    await pm.loginPage.userLogin("fakeUser", "fakePass");
    await pm.loginPage.assertFailedLogin();
});
