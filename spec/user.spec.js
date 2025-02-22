const User = require("../lab2");

describe("user testing", () => {
  let user1;
  beforeEach(() => {
    user1 = new User("sondos", "147852");
  });

  describe("test add to cart func.", () => {
    it("should add product to cart", () => {
      // let user1 = new User('Nour','1234567')
      const product = { name: "apple", price: 5 };
      user1.addToCart(product);

      expect(user1.cart).toEqual([{ name: "apple", price: 5 }]);
    });
  });

  describe("test calculate total cart price func.", () => {
    it("should calculate total cart price", () => {
      // let user1 = new User('sondos','147852')
      const products = [
        { name: "headphones", price: 100 },
        { name: "laptop", price: 1500 },
        { name: "smartwatch", price: 50 },
      ];
      products.forEach((product) => user1.addToCart(product));
      expect(user1.calculateTotalCartPrice()).toEqual(1650);
    });
  });
});
