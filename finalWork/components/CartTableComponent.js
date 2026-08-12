export class CartTableComponent {
  constructor(page) {
    this.cartProduct = page.locator('.cart_product');
    this.cartProductName = page.locator('.cart_description');
    this.cartProductPrice = page.locator('.cart_price');
    this.cartProductQuantity = page.locator('.cart_quantity');
    this.cartProductTotal = page.locator('.cart_total');
  }
  async getProducts() {
    const count = await this.cartProductName.count();
    const products = [];
    for (let i = 0; i < count; i++) {
      products.push({
        name: await this.cartProductName.nth(i).innerText(),
        price: await this.cartProductPrice.nth(i).innerText(),
        quantity: await this.cartProductQuantity.nth(i).innerText(),
        total: await this.cartProductTotal.nth(i).innerText(),
      });
    }
    return products;
  }
}
