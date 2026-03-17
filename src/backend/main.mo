import Order "mo:core/Order";
import Text "mo:core/Text";
import Array "mo:core/Array";

actor {
  type Product = {
    name : Text;
    description : Text;
    price : Float;
    category : Text;
    imageUrl : Text;
    rating : Float;
  };

  module Product {
    public func compare(product1 : Product, product2 : Product) : Order.Order {
      if (product1.rating > product2.rating) { return #less };
      if (product1.rating < product2.rating) { return #greater };
      Text.compare(product1.name, product2.name);
    };
  };

  let diyas : [Product] = [{
    name = "Clay Diyas";
    description = "Traditional hand-made clay diyas in various sizes.";
    price = 5.0;
    category = "Diyas";
    imageUrl = "https://example.com/clay-diyas.jpg";
    rating = 4.8;
  }];

  let brassPujaItems : [Product] = [{
    name = "Brass Bell";
    description = "Elegant Brass Bell for temple and puja room.";
    price = 12.5;
    category = "Brass Puja Items";
    imageUrl = "https://example.com/brass-bell.jpg";
    rating = 4.7;
  }];

  let incense : [Product] = [{
    name = "Sandalwood Incense Sticks";
    description = "All-natural sandalwood incense sticks.";
    price = 8.0;
    category = "Incense";
    imageUrl = "https://example.com/sandalwood-incense.jpg";
    rating = 4.9;
  }];

  let woodenGiftBoxes : [Product] = [{
    name = "Wooden Gift Box";
    description = "Handcrafted wooden box for storing puja items.";
    price = 20.0;
    category = "Wooden Gift Boxes";
    imageUrl = "https://example.com/wooden-gift-box.jpg";
    rating = 4.6;
  }];

  let bestsellers : [Product] = diyas.concat(brassPujaItems).concat(incense).concat(woodenGiftBoxes);

  public query ({ caller }) func getCollection(collection : Text) : async [Product] {
    switch (collection) {
      case ("Diyas") { diyas };
      case ("Brass Puja Items") { brassPujaItems };
      case ("Incense") { incense };
      case ("Wooden Gift Boxes") { woodenGiftBoxes };
      case (_) { [] };
    };
  };

  public query ({ caller }) func getBestsellers() : async [Product] {
    bestsellers.sort();
  };
};
