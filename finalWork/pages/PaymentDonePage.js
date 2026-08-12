import { BasePage } from './BasePage.js';
import fs from 'fs/promises';

export default class PaymentDonePage extends BasePage {
  constructor(page) {
    super(page);

    this.orderPlacedTitle = page.getByTestId('order-placed');
    this.continueButton = page.getByTestId('continue-button');
    this.downloadInvoice = page.getByRole('link', { name: 'Download Invoice' });
  }

  async getInvoiceText(download) {
    const path = await download.path();
    return await fs.readFile(path, 'utf-8');
  }

  /* мб сделать загрузчик файла как бизнес действие
  async downloadInvoiceFile() {
  const downloadPromise = this.page.waitForEvent("download");

  await this.downloadInvoice.click();

  return await downloadPromise;
}
  */
}
