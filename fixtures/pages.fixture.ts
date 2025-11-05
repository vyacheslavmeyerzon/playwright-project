import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { ProductPage } from '../pages/ProductPage';
import { Header } from '../components/Header';
import { Navigation } from '../components/Navigation';
import { Modal } from '../components/Modal';
import { Form } from '../components/Form';

/**
 * Page Object fixtures
 */
export type PageFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  productPage: ProductPage;
  header: Header;
  navigation: Navigation;
  modal: Modal;
  form: Form;
};

/**
 * Extended test with Page Object fixtures
 */
export const test = base.extend<PageFixtures>({
  /**
   * LoginPage fixture
   */
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  /**
   * DashboardPage fixture
   */
  dashboardPage: async ({ page }, use) => {
    const dashboardPage = new DashboardPage(page);
    await use(dashboardPage);
  },

  /**
   * ProductPage fixture
   */
  productPage: async ({ page }, use) => {
    const productPage = new ProductPage(page);
    await use(productPage);
  },

  /**
   * Header component fixture
   */
  header: async ({ page }, use) => {
    const header = new Header(page);
    await use(header);
  },

  /**
   * Navigation component fixture
   */
  navigation: async ({ page }, use) => {
    const navigation = new Navigation(page);
    await use(navigation);
  },

  /**
   * Modal component fixture
   */
  modal: async ({ page }, use) => {
    const modal = new Modal(page);
    await use(modal);
  },

  /**
   * Form component fixture
   */
  form: async ({ page }, use) => {
    const form = new Form(page);
    await use(form);
  },
});

export { expect } from '@playwright/test';
