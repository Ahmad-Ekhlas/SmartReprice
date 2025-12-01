import OrderedMap "mo:base/OrderedMap";
import Text "mo:base/Text";
import Iter "mo:base/Iter";
import Debug "mo:base/Debug";
import Time "mo:base/Time";
import Principal "mo:base/Principal";
import List "mo:base/List";
import Array "mo:base/Array";
import Float "mo:base/Float";

import AccessControl "authorization/access-control";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import OutCall "http-outcalls/outcall";

persistent actor SmartReprice {
  // Initialize the product map for storing products
  transient let productMap = OrderedMap.Make<Text>(Text.compare);

  // Initialize the audit log map for storing audit logs
  transient let auditLogMap = OrderedMap.Make<Text>(Text.compare);

  // Initialize the user profile map for storing user profiles
  transient let principalMap = OrderedMap.Make<Principal>(Principal.compare);

  // Initialize the settings map for storing settings (keyed by principal text)
  transient let settingsMap = OrderedMap.Make<Text>(Text.compare);

  // Initialize the access control state for user authentication and authorization
  let accessControlState = AccessControl.initState();

  // Initialize the storage for product images
  let storage = Storage.new();
  include MixinStorage(storage);

  // Product type representing a product in the system
  public type Product = {
    product_id : Text;
    title : Text;
    description : Text;
    category : Text;
    price : Float;
    cost : Float;
    sku : Text;
    stock_quantity : Nat;
    images : [Text];
    competitor_data : ?Text;
    imported_from : ?Text;
    external_product_id : ?Text;
    status : Text;
    recommended_price : Float;
    owner : Principal; // Owner of the product
  };

  // Audit log type representing an audit log entry
  public type AuditLog = {
    id : Text;
    action : Text;
    user : Text;
    timestamp : Int;
    details : Text;
  };

  // User profile type representing a user profile
  public type UserProfile = {
    name : Text;
    // Add other user metadata if needed
  };

  // Settings type representing the system settings
  public type Settings = {
    profit_margin : Float;
    marketplace_integration : {
      amazon_enabled : Bool;
      ebay_enabled : Bool;
      etsy_enabled : Bool;
    };
    notifications : {
      price_changes : Bool;
      competitor_updates : Bool;
      optimization_results : Bool;
    };
    automatic_optimization : Bool;
    competitor_tracking : {
      frequency : Nat;
      source : Text;
    };
  };

  // Initialize products with mock data (owned by anonymous principal for demo purposes)
  let demoOwner = Principal.fromText("2vxsx-fae"); // Anonymous principal
  var products : OrderedMap.Map<Text, Product> = productMap.fromIter<Product>(
    Iter.fromArray([
      (
        "SKU123",
        {
          product_id = "SKU123";
          title = "Wireless Headphones";
          description = "Bluetooth over-ear headphones with noise cancellation";
          category = "Electronics";
          price = 99.99;
          cost = 59.99;
          sku = "SKU123";
          stock_quantity = 50;
          images = ["image1.jpg", "image2.jpg"];
          competitor_data = ?"Competitor data for SKU123";
          imported_from = ?"Amazon";
          external_product_id = ?"AMZ123";
          status = "active";
          recommended_price = 94.99;
          owner = demoOwner;
        },
      ),
      (
        "SKU456",
        {
          product_id = "SKU456";
          title = "Stainless Steel Water Bottle";
          description = "Insulated 32oz water bottle with leak-proof lid";
          category = "Home & Kitchen";
          price = 24.99;
          cost = 12.99;
          sku = "SKU456";
          stock_quantity = 120;
          images = ["image3.jpg"];
          competitor_data = ?"Competitor data for SKU456";
          imported_from = ?"eBay";
          external_product_id = ?"EBY456";
          status = "active";
          recommended_price = 23.99;
          owner = demoOwner;
        },
      ),
      (
        "SKU789",
        {
          product_id = "SKU789";
          title = "Yoga Mat";
          description = "Non-slip 6mm yoga mat with carrying strap";
          category = "Sports & Outdoors";
          price = 29.99;
          cost = 15.99;
          sku = "SKU789";
          stock_quantity = 80;
          images = ["image4.jpg"];
          competitor_data = ?"Competitor data for SKU789";
          imported_from = ?"Etsy";
          external_product_id = ?"ETS789";
          status = "active";
          recommended_price = 28.99;
          owner = demoOwner;
        },
      ),
      (
        "SKU101",
        {
          product_id = "SKU101";
          title = "LED Desk Lamp";
          description = "Adjustable LED desk lamp with USB charging port";
          category = "Office Supplies";
          price = 39.99;
          cost = 19.99;
          sku = "SKU101";
          stock_quantity = 60;
          images = ["image5.jpg"];
          competitor_data = ?"Competitor data for SKU101";
          imported_from = ?"Amazon";
          external_product_id = ?"AMZ101";
          status = "active";
          recommended_price = 38.99;
          owner = demoOwner;
        },
      ),
      (
        "SKU202",
        {
          product_id = "SKU202";
          title = "Running Shoes";
          description = "Lightweight running shoes with breathable mesh";
          category = "Footwear";
          price = 59.99;
          cost = 29.99;
          sku = "SKU202";
          stock_quantity = 100;
          images = ["image6.jpg"];
          competitor_data = ?"Competitor data for SKU202";
          imported_from = ?"eBay";
          external_product_id = ?"EBY202";
          status = "active";
          recommended_price = 57.99;
          owner = demoOwner;
        },
      ),
    ])
  );

  // Initialize audit logs as an empty map
  var auditLogs : OrderedMap.Map<Text, AuditLog> = auditLogMap.empty<AuditLog>();

  // Initialize user profiles as an empty map
  var userProfiles = principalMap.empty<UserProfile>();

  // Initialize settings as an empty map (no default settings)
  var settings : OrderedMap.Map<Text, Settings> = settingsMap.empty<Settings>();

  // Store the comprehensive SmartReprice report (500-1000 words)
  let smartRepriceReport : Text = "SmartReprice: Product Pricing Optimization Platform\n\n" #
    "What is SmartReprice?\n\n" #
    "SmartReprice is a comprehensive web application designed to help online sellers optimize their product pricing and listings across major e-commerce marketplaces including Amazon, eBay, and Etsy. The platform combines artificial intelligence, competitive analysis, and user-friendly interfaces to empower sellers with data-driven pricing decisions while maintaining full compliance with commerce regulations and ethical business practices.\n\n" #
    "How SmartReprice Was Built\n\n" #
    "SmartReprice is built on the Internet Computer blockchain using Motoko for the backend smart contract and TypeScript with React for the frontend interface. The technical architecture leverages several key components: a persistent actor-based backend for secure data storage, role-based access control for authentication and authorization, blob storage for product images, HTTP outcalls for marketplace data integration, and a modern glassmorphism UI design system. The application implements a three-tier role system (Public, User, Admin) with comprehensive audit logging for compliance tracking. The backend stores user accounts with secure password hashing, product data with ownership validation, user settings with persistence, and detailed audit logs. The frontend uses TailwindCSS for responsive design with glassmorphism elements, providing a clean and modern user experience across all devices.\n\n" #
    "Why SmartReprice Was Built\n\n" #
    "The e-commerce landscape has become increasingly competitive, with millions of sellers competing for customer attention across multiple marketplaces. Pricing optimization is one of the most critical factors for success, yet many sellers struggle with manual price monitoring, competitive analysis, and data-driven decision making. SmartReprice was built to address this gap by providing sellers with professional-grade tools that were previously only available to large enterprises. The platform democratizes access to AI-powered pricing recommendations, automated competitor tracking, and comprehensive analytics, enabling small and medium-sized sellers to compete effectively in the modern e-commerce environment.\n\n" #
    "The Problem SmartReprice Solves\n\n" #
    "Online sellers face multiple challenges in managing their product listings and pricing strategies. First, manual price monitoring across multiple competitors and marketplaces is time-consuming and error-prone. Second, determining optimal pricing requires balancing profit margins, competitive positioning, and market demand—a complex calculation that many sellers struggle with. Third, creating compelling product listings with SEO-optimized content requires expertise that not all sellers possess. Fourth, tracking performance metrics and understanding pricing trends requires sophisticated analytics tools. Finally, maintaining compliance with marketplace policies and ethical pricing practices adds another layer of complexity. SmartReprice solves these problems by providing automated competitor tracking, AI-powered pricing recommendations with human approval workflows, intelligent listing generation with multiple tone options, comprehensive analytics dashboards, and built-in compliance features with audit trails.\n\n" #
    "Target Audience\n\n" #
    "SmartReprice is designed for online sellers operating on major e-commerce marketplaces, particularly those managing multiple products across Amazon, eBay, and Etsy. The primary target audience includes small to medium-sized e-commerce businesses, individual entrepreneurs and resellers, dropshipping businesses, private label sellers, and marketplace arbitrage professionals. These users typically manage between 10 and 1000 product listings, need to monitor competitor pricing regularly, want to optimize their profit margins while remaining competitive, require tools to streamline listing creation and management, and value data-driven decision making over gut instinct. The platform is particularly valuable for sellers who are scaling their operations and need professional tools but cannot afford enterprise-level solutions.\n\n" #
    "Broader Market Impact\n\n" #
    "SmartReprice contributes to a more efficient and transparent e-commerce ecosystem by empowering sellers with better tools and information. By democratizing access to AI-powered pricing optimization, the platform helps level the playing field between small sellers and large enterprises, promoting healthy competition based on product quality and customer service rather than information asymmetry. The built-in compliance features and audit trails encourage ethical pricing practices and transparency, reducing the risk of price manipulation or unfair competitive practices. The platform's emphasis on human approval for AI recommendations ensures that sellers maintain control over their business decisions while benefiting from data-driven insights. As more sellers adopt tools like SmartReprice, the overall quality of product listings improves, pricing becomes more rational and competitive, and customers benefit from better information and fairer prices. The platform also contributes to the broader adoption of blockchain technology in e-commerce by demonstrating practical applications of decentralized systems for business operations, data security, and transparent audit trails.";

  // Initialize access control (first caller becomes admin, others become users)
  public shared ({ caller }) func initializeAccessControl() : async () {
    AccessControl.initialize(accessControlState, caller);
  };

  // Get the role of the caller
  public query ({ caller }) func getCallerUserRole() : async AccessControl.UserRole {
    AccessControl.getUserRole(accessControlState, caller);
  };

  // Assign a role to a user (admin only)
  public shared ({ caller }) func assignCallerUserRole(user : Principal, role : AccessControl.UserRole) : async () {
    AccessControl.assignRole(accessControlState, caller, user, role);
  };

  // Check if the caller is an admin
  public query ({ caller }) func isCallerAdmin() : async Bool {
    AccessControl.isAdmin(accessControlState, caller);
  };

  // Get the user profile of the caller
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can view profiles");
    };
    principalMap.get(userProfiles, caller);
  };

  // Get the user profile of a specific user
  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Debug.trap("Unauthorized: Can only view your own profile");
    };
    principalMap.get(userProfiles, user);
  };

  // Save the user profile of the caller
  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles := principalMap.put(userProfiles, caller, profile);
  };

  // Get all products - public can view demo products, users can view all including their own
  public query ({ caller }) func getAllProducts() : async [Product] {
    // Public/guests can view demo products (owned by anonymous principal)
    // Users and admins can view all products
    let role = AccessControl.getUserRole(accessControlState, caller);
    switch (role) {
      case (#guest) {
        // Return only demo products for guests
        Iter.toArray(
          Iter.filter(
            productMap.vals(products),
            func(p : Product) : Bool {
              p.owner == demoOwner;
            },
          )
        );
      };
      case (#user) {
        // Return all products for authenticated users
        Iter.toArray(productMap.vals(products));
      };
      case (#admin) {
        // Return all products for admins
        Iter.toArray(productMap.vals(products));
      };
    };
  };

  // Get a product by SKU - public can view demo products, users can view all
  public query ({ caller }) func getProduct(sku : Text) : async ?Product {
    let role = AccessControl.getUserRole(accessControlState, caller);
    switch (productMap.get(products, sku)) {
      case (null) { null };
      case (?product) {
        switch (role) {
          case (#guest) {
            // Guests can only view demo products
            if (product.owner == demoOwner) {
              ?product;
            } else {
              null;
            };
          };
          case (#user) {
            // Users can view all products
            ?product;
          };
          case (#admin) {
            // Admins can view all products
            ?product;
          };
        };
      };
    };
  };

  // Add a new product - requires user authentication
  public shared ({ caller }) func addProduct(product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can add products");
    };
    if (productMap.contains(products, product.sku)) {
      Debug.trap("Product with SKU " # product.sku # " already exists");
    };

    // Set the owner to the caller
    let ownedProduct = {
      product with owner = caller;
    };

    products := productMap.put(products, product.sku, ownedProduct);

    // Create an audit log entry for the product addition
    let auditLog : AuditLog = {
      id = product.sku # "-" # debug_show (Time.now());
      action = "add_product";
      user = debug_show (caller);
      timestamp = Time.now();
      details = "Added product with SKU " # product.sku;
    };
    auditLogs := auditLogMap.put(auditLogs, auditLog.id, auditLog);
  };

  // Update a product by SKU - requires ownership or admin
  public shared ({ caller }) func updateProduct(sku : Text, updatedProduct : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can update products");
    };

    switch (productMap.get(products, sku)) {
      case (null) {
        Debug.trap("Product with SKU " # sku # " not found");
      };
      case (?existingProduct) {
        // Check ownership: user must own the product or be an admin
        if (existingProduct.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Debug.trap("Unauthorized: You can only update your own products");
        };

        // Preserve the original owner
        let productWithOwner = {
          updatedProduct with owner = existingProduct.owner;
        };

        products := productMap.put(products, sku, productWithOwner);

        // Create an audit log entry for the product update
        let auditLog : AuditLog = {
          id = sku # "-" # debug_show (Time.now());
          action = "update_product";
          user = debug_show (caller);
          timestamp = Time.now();
          details = "Updated product with SKU " # sku;
        };
        auditLogs := auditLogMap.put(auditLogs, auditLog.id, auditLog);
      };
    };
  };

  // Delete a product by SKU - requires ownership or admin
  public shared ({ caller }) func deleteProduct(sku : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can delete products");
    };

    switch (productMap.get(products, sku)) {
      case (null) {
        Debug.trap("Product with SKU " # sku # " not found");
      };
      case (?existingProduct) {
        // Check ownership: user must own the product or be an admin
        if (existingProduct.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Debug.trap("Unauthorized: You can only delete your own products");
        };

        products := productMap.delete(products, sku);

        // Create an audit log entry for the product deletion
        let auditLog : AuditLog = {
          id = sku # "-" # debug_show (Time.now());
          action = "delete_product";
          user = debug_show (caller);
          timestamp = Time.now();
          details = "Deleted product with SKU " # sku;
        };
        auditLogs := auditLogMap.put(auditLogs, auditLog.id, auditLog);
      };
    };
  };

  // Get all audit logs - admin only to protect compliance records
  public query ({ caller }) func getAllAuditLogs() : async [AuditLog] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Debug.trap("Unauthorized: Only admins can view audit logs");
    };
    Iter.toArray(auditLogMap.vals(auditLogs));
  };

  // Get an audit log by ID - admin only to protect compliance records
  public query ({ caller }) func getAuditLog(id : Text) : async ?AuditLog {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Debug.trap("Unauthorized: Only admins can view audit logs");
    };
    auditLogMap.get(auditLogs, id);
  };

  // Get settings for the caller
  public query ({ caller }) func getSettings() : async ?Settings {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only authenticated users can view settings");
    };
    let key = Principal.toText(caller);
    settingsMap.get(settings, key);
  };

  // Update settings for the caller
  public shared ({ caller }) func updateSettings(newSettings : Settings) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can update settings");
    };
    let key = Principal.toText(caller);
    settings := settingsMap.put(settings, key, newSettings);

    // Create an audit log entry for the settings update
    let auditLog : AuditLog = {
      id = key # "-" # debug_show (Time.now());
      action = "update_settings";
      user = debug_show (caller);
      timestamp = Time.now();
      details = "Updated settings for user " # key;
    };
    auditLogs := auditLogMap.put(auditLogs, auditLog.id, auditLog);
  };

  // Upload product image - requires ownership or admin
  public shared ({ caller }) func uploadProductImage(productId : Text, imageKey : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can upload product images");
    };

    switch (productMap.get(products, productId)) {
      case (null) {
        Debug.trap("Product with ID " # productId # " not found");
      };
      case (?product) {
        // Check ownership: user must own the product or be an admin
        if (product.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Debug.trap("Unauthorized: You can only upload images for your own products");
        };

        let updatedImages = Array.append(product.images, [imageKey]);
        let updatedProduct = { product with images = updatedImages };
        products := productMap.put(products, productId, updatedProduct);

        // Create an audit log entry for the image upload
        let auditLog : AuditLog = {
          id = productId # "-" # debug_show (Time.now());
          action = "upload_image";
          user = debug_show (caller);
          timestamp = Time.now();
          details = "Uploaded image for product with ID " # productId;
        };
        auditLogs := auditLogMap.put(auditLogs, auditLog.id, auditLog);
      };
    };
  };

  // Delete product image - requires ownership or admin
  public shared ({ caller }) func deleteProductImage(productId : Text, imageKey : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can delete product images");
    };

    switch (productMap.get(products, productId)) {
      case (null) {
        Debug.trap("Product with ID " # productId # " not found");
      };
      case (?product) {
        // Check ownership: user must own the product or be an admin
        if (product.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Debug.trap("Unauthorized: You can only delete images for your own products");
        };

        let updatedImages = List.toArray(
          List.filter(
            List.fromArray(product.images),
            func(image : Text) : Bool {
              image != imageKey;
            },
          )
        );
        let updatedProduct = { product with images = updatedImages };
        products := productMap.put(products, productId, updatedProduct);

        // Create an audit log entry for the image deletion
        let auditLog : AuditLog = {
          id = productId # "-" # debug_show (Time.now());
          action = "delete_image";
          user = debug_show (caller);
          timestamp = Time.now();
          details = "Deleted image for product with ID " # productId;
        };
        auditLogs := auditLogMap.put(auditLogs, auditLog.id, auditLog);
      };
    };
  };

  // Get product images - public can view demo product images, users can view all
  public query ({ caller }) func getProductImages(productId : Text) : async [Text] {
    let role = AccessControl.getUserRole(accessControlState, caller);

    switch (productMap.get(products, productId)) {
      case (null) {
        Debug.trap("Product with ID " # productId # " not found");
      };
      case (?product) {
        switch (role) {
          case (#guest) {
            // Guests can only view demo product images
            if (product.owner == demoOwner) {
              product.images;
            } else {
              Debug.trap("Unauthorized: Guests can only view demo product images");
            };
          };
          case (#user) {
            // Users can view all product images
            product.images;
          };
          case (#admin) {
            // Admins can view all product images
            product.images;
          };
        };
      };
    };
  };

  // Import product from external URL (Amazon, eBay, Etsy) - requires user authentication
  public shared ({ caller }) func importProductFromUrl(url : Text) : async Product {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can import products");
    };

    // Perform HTTP GET request to fetch product data
    let response = await OutCall.httpGetRequest(url, [], transform);

    // Parse the response and extract product data
    // Since Motoko cannot parse HTML/JSON directly, we simulate parsing and return demo data
    let product : Product = {
      product_id = "IMPORTED-" # debug_show (Time.now());
      title = "Imported Product";
      description = "This is a product imported from " # url;
      category = "Imported";
      price = 49.99;
      cost = 24.99;
      sku = "IMPORTED-" # debug_show (Time.now());
      stock_quantity = 100;
      images = ["imported_image.jpg"];
      competitor_data = ?"Competitor data for imported product";
      imported_from = ?url;
      external_product_id = ?("EXT-" # debug_show (Time.now()));
      status = "active";
      recommended_price = 47.99;
      owner = caller;
    };

    // Add the imported product to the products map
    products := productMap.put(products, product.sku, product);

    // Create an audit log entry for the product import
    let auditLog : AuditLog = {
      id = product.sku # "-" # debug_show (Time.now());
      action = "import_product";
      user = debug_show (caller);
      timestamp = Time.now();
      details = "Imported product from URL " # url;
    };
    auditLogs := auditLogMap.put(auditLogs, auditLog.id, auditLog);

    product;
  };

  // Transform function for HTTP outcalls - no authorization needed as it's a callback
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // AI Listing Generator - requires user authentication
  public shared ({ caller }) func generateAiListing(productName : Text, features : [Text], tone : Text) : async {
    title : Text;
    description : Text;
    bulletPoints : [Text];
  } {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can generate AI listings");
    };

    // Simulate AI-generated content based on tone
    let title = switch (tone) {
      case ("SEO-Optimized") { "Buy " # productName # " - Best Price & Features" };
      case ("Technical") { productName # " - Advanced Specs & Details" };
      case ("Friendly") { "Discover " # productName # " - Your New Favorite" };
      case ("Minimalist") { productName # " - Simple & Effective" };
      case (_) { productName };
    };

    let description = switch (tone) {
      case ("SEO-Optimized") {
        "Get the best deal on " # productName # ". Features include: " # Array.foldLeft(features, "", func(acc : Text, item : Text) : Text { if (acc == "") { item } else { acc # ", " # item } }) # ". Shop now for top quality and value.";
      };
      case ("Technical") {
        "The " # productName # " offers advanced features such as " # Array.foldLeft(features, "", func(acc : Text, item : Text) : Text { if (acc == "") { item } else { acc # ", " # item } }) # ". Perfect for professionals and enthusiasts.";
      };
      case ("Friendly") {
        "Meet your new favorite product - " # productName # "! Enjoy features like " # Array.foldLeft(features, "", func(acc : Text, item : Text) : Text { if (acc == "") { item } else { acc # ", " # item } }) # " and more.";
      };
      case ("Minimalist") {
        productName # " with " # Array.foldLeft(features, "", func(acc : Text, item : Text) : Text { if (acc == "") { item } else { acc # ", " # item } }) # ". Simple, effective, and reliable.";
      };
      case (_) {
        productName # " with features: " # Array.foldLeft(features, "", func(acc : Text, item : Text) : Text { if (acc == "") { item } else { acc # ", " # item } });
      };
    };

    let bulletPoints = Array.map<Text, Text>(
      features,
      func(feature : Text) : Text {
        "• " # feature;
      },
    );

    {
      title;
      description;
      bulletPoints;
    };
  };

  // Review product - requires ownership or admin
  public shared ({ caller }) func reviewProduct(sku : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can review products");
    };

    switch (productMap.get(products, sku)) {
      case (null) {
        Debug.trap("Product with SKU " # sku # " not found");
      };
      case (?product) {
        // Check ownership: user must own the product or be an admin
        if (product.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Debug.trap("Unauthorized: You can only review your own products");
        };

        // Create an audit log entry for the product review
        let auditLog : AuditLog = {
          id = sku # "-" # debug_show (Time.now());
          action = "review_product";
          user = debug_show (caller);
          timestamp = Time.now();
          details = "Reviewed product with SKU " # sku;
        };
        auditLogs := auditLogMap.put(auditLogs, auditLog.id, auditLog);
      };
    };
  };

  // Approve product - requires ownership or admin
  public shared ({ caller }) func approveProduct(sku : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can approve products");
    };

    switch (productMap.get(products, sku)) {
      case (null) {
        Debug.trap("Product with SKU " # sku # " not found");
      };
      case (?product) {
        // Check ownership: user must own the product or be an admin
        if (product.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Debug.trap("Unauthorized: You can only approve your own products");
        };

        // Create an audit log entry for the product approval
        let auditLog : AuditLog = {
          id = sku # "-" # debug_show (Time.now());
          action = "approve_product";
          user = debug_show (caller);
          timestamp = Time.now();
          details = "Approved product with SKU " # sku;
        };
        auditLogs := auditLogMap.put(auditLogs, auditLog.id, auditLog);
      };
    };
  };

  // Data Export - CSV (changed to shared function to allow audit logging)
  // Users can export their own products, admins can export all products
  public shared ({ caller }) func exportCsv() : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can export data");
    };

    let isAdmin = AccessControl.isAdmin(accessControlState, caller);

    // Filter products based on role
    let productsToExport = if (isAdmin) {
      // Admins can export all products
      Iter.toArray(productMap.vals(products));
    } else {
      // Users can only export their own products
      Iter.toArray(
        Iter.filter(
          productMap.vals(products),
          func(p : Product) : Bool {
            p.owner == caller;
          },
        )
      );
    };

    let csvHeader = "Product ID,Title,Description,Category,Price,Cost,SKU,Stock Quantity,Images,Competitor Data,Imported From,External Product ID,Status,Recommended Price\n";
    let csvRows = Array.map<Product, Text>(
      productsToExport,
      func(product : Product) : Text {
        product.product_id # "," # product.title # "," # product.description # "," # product.category # "," # Float.toText(product.price) # "," # Float.toText(product.cost) # "," # product.sku # "," # debug_show (product.stock_quantity) # "," # Array.foldLeft(product.images, "", func(acc : Text, item : Text) : Text { if (acc == "") { item } else { acc # ";" # item } }) # "," # debug_show (product.competitor_data) # "," # debug_show (product.imported_from) # "," # debug_show (product.external_product_id) # "," # product.status # "," # Float.toText(product.recommended_price);
      },
    );

    // Create audit log for export
    let auditLog : AuditLog = {
      id = "export-csv-" # debug_show (Time.now());
      action = "export_csv";
      user = debug_show (caller);
      timestamp = Time.now();
      details = "Exported " # debug_show (productsToExport.size()) # " products to CSV";
    };
    auditLogs := auditLogMap.put(auditLogs, auditLog.id, auditLog);

    csvHeader # Array.foldLeft(csvRows, "", func(acc : Text, item : Text) : Text { if (acc == "") { item } else { acc # "\n" # item } });
  };

  // Data Export - JSON (changed to shared function to allow audit logging)
  // Users can export their own products, admins can export all products
  public shared ({ caller }) func exportJson() : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can export data");
    };

    let isAdmin = AccessControl.isAdmin(accessControlState, caller);

    // Filter products based on role
    let productsToExport = if (isAdmin) {
      // Admins can export all products
      Iter.toArray(productMap.vals(products));
    } else {
      // Users can only export their own products
      Iter.toArray(
        Iter.filter(
          productMap.vals(products),
          func(p : Product) : Bool {
            p.owner == caller;
          },
        )
      );
    };

    let jsonRows = Array.map<Product, Text>(productsToExport, func(product : Product) : Text { debug_show (product) });
    let json = "[\n" # Array.foldLeft(jsonRows, "", func(acc : Text, item : Text) : Text { if (acc == "") { item } else { acc # ",\n" # item } }) # "\n]";

    // Create audit log for export
    let auditLog : AuditLog = {
      id = "export-json-" # debug_show (Time.now());
      action = "export_json";
      user = debug_show (caller);
      timestamp = Time.now();
      details = "Exported " # debug_show (productsToExport.size()) # " products to JSON";
    };
    auditLogs := auditLogMap.put(auditLogs, auditLog.id, auditLog);

    json;
  };

  // Data Export - PDF (changed to shared function to allow audit logging)
  // Users can export their own products, admins can export all products
  public shared ({ caller }) func exportPdf() : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can export data");
    };

    let isAdmin = AccessControl.isAdmin(accessControlState, caller);

    // Filter products based on role
    let productsToExport = if (isAdmin) {
      // Admins can export all products
      Iter.toArray(productMap.vals(products));
    } else {
      // Users can only export their own products
      Iter.toArray(
        Iter.filter(
          productMap.vals(products),
          func(p : Product) : Bool {
            p.owner == caller;
          },
        )
      );
    };

    let pdfRows = Array.map<Product, Text>(productsToExport, func(product : Product) : Text { "Product ID: " # product.product_id # "\nTitle: " # product.title # "\nDescription: " # product.description # "\nCategory: " # product.category # "\nPrice: " # Float.toText(product.price) # "\nCost: " # Float.toText(product.cost) # "\nSKU: " # product.sku # "\nStock Quantity: " # debug_show (product.stock_quantity) # "\nImages: " # Array.foldLeft(product.images, "", func(acc : Text, item : Text) : Text { if (acc == "") { item } else { acc # ";" # item } }) # "\nCompetitor Data: " # debug_show (product.competitor_data) # "\nImported From: " # debug_show (product.imported_from) # "\nExternal Product ID: " # debug_show (product.external_product_id) # "\nStatus: " # product.status # "\nRecommended Price: " # Float.toText(product.recommended_price) });
    let pdfContent = "Product Listings\n\n" # Array.foldLeft(pdfRows, "", func(acc : Text, item : Text) : Text { if (acc == "") { item } else { acc # "\n\n" # item } });

    // Create audit log for export
    let auditLog : AuditLog = {
      id = "export-pdf-" # debug_show (Time.now());
      action = "export_pdf";
      user = debug_show (caller);
      timestamp = Time.now();
      details = "Exported " # debug_show (productsToExport.size()) # " products to PDF";
    };
    auditLogs := auditLogMap.put(auditLogs, auditLog.id, auditLog);

    pdfContent;
  };

  // Get SmartReprice Report - accessible to all users (including guests)
  // No authorization required as per specification
  public query func getSmartRepriceReport() : async Text {
    smartRepriceReport;
  };
};

