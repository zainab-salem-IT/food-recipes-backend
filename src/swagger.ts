import swaggerUi from "swagger-ui-express";

const swaggerDocument = {
  openapi: "3.0.0",

  info: {
    title: "Savorly API",
    version: "1.0.0",
    description: "API for the Savorly food recipes application",
  },

  servers: [
    {
      url: "http://localhost:5000",
    },
  ],

  tags: [
    {
      name: "Authentication",
      description: "User registration, login and session management",
    },
    {
      name: "Categories",
      description: "Recipe categories",
    },
    {
      name: "Recipes",
      description: "Recipe management and discovery",
    },
    {
      name: "Favorites",
      description: "Manage user's favorite recipes",
    },
    {
      name: "Shopping List",
      description: "Manage user's personal shopping list",
    },
    {
      name: "Contact",
      description: "Public contact form messages (no authentication required)",
    },
  ],

  components: {
    securitySchemes: {
      sessionCookie: {
        type: "apiKey",
        in: "cookie",
        name: "session",
        description:
          "Authentication session cookie created after successful login.",
      },
    },

    schemas: {
      User: {
        type: "object",
        properties: {
          id: {
            type: "string",
            example: "cmtocu84o0000u4txt9jl7vez",
          },
          name: {
            type: "string",
            example: "Zainab",
          },
          email: {
            type: "string",
            format: "email",
            example: "zainab@example.com",
          },
          createdAt: {
            type: "string",
            format: "date-time",
          },
        },
      },

      Ingredient: {
        type: "object",
        properties: {
          id: {
            type: "string",
            example: "cmtoni12p001ey8txrtslvbng",
          },
          name: {
            type: "string",
            example: "Chicken",
          },
          normalizedName: {
            type: "string",
            example: "chicken",
          },
        },
      },

      Category: {
        type: "object",
        properties: {
          id: {
            type: "string",
            example: "cmcategory123",
          },
          name: {
            type: "string",
            example: "Pasta",
          },
          image: {
            type: "string",
            nullable: true,
            example:
              "https://images.unsplash.com/photo-1551183053-bf91a1d81141",
          },
        },
      },

      ShoppingListItem: {
        type: "object",
        properties: {
          id: {
            type: "string",
            example: "cmtshoppingitem123",
          },
          ingredientId: {
            type: "string",
            example: "cmtoni12p001ey8txrtslvbng",
          },
          recipeId: {
            type: "string",
            nullable: true,
            description:
              "The recipe this ingredient was added from. Null for ingredients added on their own.",
            example: "cmtrecipe123",
          },
          ingredient: {
            type: "object",
            properties: {
              id: { type: "string", example: "cmtoni12p001ey8txrtslvbng" },
              name: { type: "string", example: "Chicken breast" },
            },
          },
          recipe: {
            type: "object",
            nullable: true,
            properties: {
              id: { type: "string", example: "cmtrecipe123" },
              title: { type: "string", example: "Chicken Caesar Salad" },
              image: { type: "string", nullable: true },
            },
          },
          amount: {
            type: "number",
            nullable: true,
            example: 500,
          },
          unit: {
            type: "string",
            nullable: true,
            example: "g",
          },
          isChecked: {
            type: "boolean",
            example: false,
          },
          createdAt: {
            type: "string",
            format: "date-time",
          },
          updatedAt: {
            type: "string",
            format: "date-time",
          },
        },
      },
    },
  },

  paths: {
    // =========================
    // Authentication
    // =========================

    "/api/auth/register": {
      post: {
        tags: ["Authentication"],
        summary: "Register a new user",

        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name", "email", "password"],
                properties: {
                  name: {
                    type: "string",
                    example: "Zainab",
                  },
                  email: {
                    type: "string",
                    format: "email",
                    example: "zainab@example.com",
                  },
                  password: {
                    type: "string",
                    format: "password",
                    example: "Password123!",
                  },
                },
              },
            },
          },
        },

        responses: {
          "201": {
            description: "User registered successfully",
          },
          "400": {
            description: "Name, email or password is missing",
          },
          "409": {
            description: "Email is already registered",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },
    },

    "/api/auth/login": {
      post: {
        tags: ["Authentication"],
        summary: "Login user",
        description: "Authenticates the user and creates a session cookie.",

        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "password"],
                properties: {
                  email: {
                    type: "string",
                    format: "email",
                    example: "zainab@example.com",
                  },
                  password: {
                    type: "string",
                    format: "password",
                    example: "Password123!",
                  },
                },
              },
            },
          },
        },

        responses: {
          "200": {
            description: "Login successful",
          },
          "400": {
            description: "Email or password is missing",
          },
          "401": {
            description: "Invalid email or password",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },
    },

    "/api/auth/me": {
      get: {
        tags: ["Authentication"],
        summary: "Get current user",
        security: [
          {
            sessionCookie: [],
          },
        ],

        responses: {
          "200": {
            description: "Current user retrieved successfully",
          },
          "401": {
            description: "Authentication required or session invalid",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },
    },

    
    "/api/auth/logout": {
      post: {
        tags: ["Authentication"],
        summary: "Logout current user",
        security: [
          {
            sessionCookie: [],
          },
        ],

        responses: {
          "200": {
            description: "Logout successful",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },
    },


    // =========================
    // Contact
    // =========================

    "/api/contact": {
      post: {
        tags: ["Contact"],
        summary: "Submit a contact message",
        description:
          "Allows visitors to send a message to the Savorly team. Authentication is not required.",

        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name", "email", "subject", "message"],
                properties: {
                  name: {
                    type: "string",
                    minLength: 2,
                    maxLength: 80,
                    example: "Sarah",
                  },
                  email: {
                    type: "string",
                    format: "email",
                    example: "sarah@example.com",
                  },
                  subject: {
                    type: "string",
                    minLength: 3,
                    maxLength: 120,
                    example: "Recipe suggestion",
                  },
                  message: {
                    type: "string",
                    minLength: 10,
                    maxLength: 3000,
                    example:
                      "I would love to see more vegetarian recipes on Savorly!",
                  },
                },
              },
            },
          },
        },

        responses: {
          "201": {
            description: "Contact message submitted successfully",
          },
          "400": {
            description: "Invalid input or missing required fields",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },
    },

    // =========================
    // Recipes
    // =========================

    // =========================
    // Categories
    // =========================

    "/api/categories": {
      get: {
        tags: ["Categories"],
        summary: "Get all categories",
        description: "Retrieve all recipe categories with their images.",

        responses: {
          "200": {
            description: "Categories retrieved successfully",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    categories: {
                      type: "array",
                      items: {
                        $ref: "#/components/schemas/Category",
                      },
                    },
                  },
                },
              },
            },
          },
          "500": {
            description: "Internal server error",
          },
        },
      },
    },

    "/api/recipes": {
      get: {
        tags: ["Recipes"],
        summary: "Get recipes",
        description:
          "Get recipes with optional search, filters, and pagination.",

        parameters: [
          {
            name: "query",
            in: "query",
            schema: {
              type: "string",
            },
            description: "Search recipes by title",
          },
          {
            name: "category",
            in: "query",
            required: false,
            description: "Filter recipes by category name",
            schema: {
              type: "string",
              example: "Pasta",
            },
          },
          {
            name: "cuisine",
            in: "query",
            schema: {
              type: "string",
            },
            example: "Italian",
          },
          {
            name: "diet",
            in: "query",
            schema: {
              type: "string",
            },
            example: "Vegan",
          },
          {
            name: "intolerances",
            in: "query",
            schema: {
              type: "string",
            },
            description:
              "Exclude recipes containing specific allergens. Use comma-separated values.",
            example: "Dairy,Gluten",
          },
          {
            name: "includeIngredients",
            in: "query",
            schema: {
              type: "string",
            },
            description:
              "Include recipes containing specific ingredients. Use comma-separated values.",
            example: "Chicken,Garlic",
          },
          {
            name: "excludeIngredients",
            in: "query",
            schema: {
              type: "string",
            },
            example: "Peanut",
          },
          {
            name: "type",
            in: "query",
            schema: {
              type: "string",
            },
            description: "Filter by meal type",
            example: "Dinner",
          },
          {
            name: "page",
            in: "query",
            schema: {
              type: "integer",
              minimum: 1,
              default: 1,
            },
          },
          {
            name: "limit",
            in: "query",
            schema: {
              type: "integer",
              minimum: 1,
              maximum: 50,
              default: 10,
            },
          },
          {
            name: "sortBy",
            in: "query",
            required: false,
            schema: {
              type: "string",
              enum: ["createdAt", "title", "totalTime"],
              default: "createdAt",
            },
            description: "Sort recipes by a specific field",
          },

          {
            name: "order",
            in: "query",
            required: false,
            schema: {
              type: "string",
              enum: ["asc", "desc"],
              default: "desc",
            },
            description: "Sort order",
          },
        ],

        responses: {
          "200": {
            description: "Recipes retrieved successfully",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },

      post: {
        tags: ["Recipes"],
        summary: "Create a recipe",

        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["title", "slug", "ingredients", "instructions"],
                properties: {
                  title: {
                    type: "string",
                    example: "Tomato Pasta",
                  },
                  slug: {
                    type: "string",
                    example: "tomato-pasta",
                  },
                  description: {
                    type: "string",
                    example: "A simple and delicious tomato pasta.",
                  },
                  image: {
                    type: "string",
                    example: "https://example.com/pasta.jpg",
                  },
                  prepTime: {
                    type: "integer",
                    example: 10,
                  },
                  cookTime: {
                    type: "integer",
                    example: 20,
                  },
                  totalTime: {
                    type: "integer",
                    example: 30,
                  },
                  servings: {
                    type: "integer",
                    example: 4,
                  },
                  vegetarian: {
                    type: "boolean",
                    example: true,
                  },
                  vegan: {
                    type: "boolean",
                    example: true,
                  },
                  glutenFree: {
                    type: "boolean",
                    example: false,
                  },
                  dairyFree: {
                    type: "boolean",
                    example: true,
                  },
                  containsAlcohol: {
                    type: "boolean",
                    example: false,
                  },
                  ingredients: {
                    type: "array",
                    items: {
                      type: "object",
                      required: ["ingredientId"],
                      properties: {
                        ingredientId: {
                          type: "string",
                        },
                        amount: {
                          type: "number",
                          example: 200,
                        },
                        unit: {
                          type: "string",
                          example: "g",
                        },
                        preparation: {
                          type: "string",
                          nullable: true,
                          example: "chopped",
                        },
                        isOptional: {
                          type: "boolean",
                          example: false,
                        },
                      },
                    },
                  },
                  categories: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                    example: ["Pasta"],
                  },
                  cuisines: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                    example: ["Italian"],
                  },
                  diets: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                    example: ["Vegan"],
                  },
                  allergies: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                    example: ["Gluten"],
                  },
                  mealTypes: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                    example: ["Dinner"],
                  },
                  equipment: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                    example: ["Pot"],
                  },
                  instructions: {
                    type: "array",
                    items: {
                      type: "object",
                      required: ["step", "text"],
                      properties: {
                        step: {
                          type: "integer",
                          example: 1,
                        },
                        text: {
                          type: "string",
                          example: "Cook the pasta until al dente.",
                        },
                        section: {
                          type: "string",
                          nullable: true,
                        },
                      },
                    },
                  },
                  nutrition: {
                    type: "object",
                    nullable: true,
                    properties: {
                      calories: {
                        type: "number",
                      },
                      protein: {
                        type: "number",
                      },
                      fat: {
                        type: "number",
                      },
                      carbs: {
                        type: "number",
                      },
                      fiber: {
                        type: "number",
                      },
                      sugar: {
                        type: "number",
                      },
                      sodium: {
                        type: "number",
                      },
                    },
                  },
                },
              },
            },
          },
        },

        responses: {
          "201": {
            description: "Recipe created successfully",
          },
          "400": {
            description: "Invalid recipe data",
          },
          "409": {
            description: "Recipe slug already exists",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },
    },

    "/api/recipes/random": {
      get: {
        tags: ["Recipes"],
        summary: "Get random recipes",

        parameters: [
          {
            name: "number",
            in: "query",
            schema: {
              type: "integer",
              minimum: 1,
              maximum: 10,
              default: 1,
            },
          },
        ],

        responses: {
          "200": {
            description: "Random recipes retrieved successfully",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },
    },

    "/api/recipes/autocomplete": {
      get: {
        tags: ["Recipes"],
        summary: "Autocomplete recipe search",

        parameters: [
          {
            name: "query",
            in: "query",
            required: true,
            schema: {
              type: "string",
            },
            example: "pasta",
          },
        ],

        responses: {
          "200": {
            description: "Autocomplete results retrieved successfully",
          },
          "400": {
            description: "Query is required",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },
    },

    "/api/recipes/{id}": {
      get: {
        tags: ["Recipes"],
        summary: "Get recipe by ID",

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],

        responses: {
          "200": {
            description: "Recipe retrieved successfully",
          },
          "404": {
            description: "Recipe not found",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },

      patch: {
        tags: ["Recipes"],
        summary: "Update a recipe",

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],

        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  title: {
                    type: "string",
                  },
                  slug: {
                    type: "string",
                  },
                  description: {
                    type: "string",
                  },
                  image: {
                    type: "string",
                  },
                  prepTime: {
                    type: "integer",
                  },
                  cookTime: {
                    type: "integer",
                  },
                  totalTime: {
                    type: "integer",
                  },
                  servings: {
                    type: "integer",
                  },
                  vegetarian: {
                    type: "boolean",
                  },
                  vegan: {
                    type: "boolean",
                  },
                  glutenFree: {
                    type: "boolean",
                  },
                  dairyFree: {
                    type: "boolean",
                  },
                  containsAlcohol: {
                    type: "boolean",
                  },
                },
              },
            },
          },
        },

        responses: {
          "200": {
            description: "Recipe updated successfully",
          },
          "404": {
            description: "Recipe not found",
          },
          "409": {
            description: "Recipe slug already exists",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },

      delete: {
        tags: ["Recipes"],
        summary: "Delete a recipe",

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],

        responses: {
          "200": {
            description: "Recipe deleted successfully",
          },
          "404": {
            description: "Recipe not found",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },
    },

    "/api/recipes/{id}/ingredients": {
      get: {
        tags: ["Recipes"],
        summary: "Get recipe ingredients",

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],

        responses: {
          "200": {
            description: "Recipe ingredients retrieved successfully",
          },
          "404": {
            description: "Recipe not found",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },
    },

    "/api/recipes/{id}/instructions": {
      get: {
        tags: ["Recipes"],
        summary: "Get recipe instructions",

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],

        responses: {
          "200": {
            description: "Recipe instructions retrieved successfully",
          },
          "404": {
            description: "Recipe not found",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },
    },

    "/api/recipes/{id}/similar": {
      get: {
        tags: ["Recipes"],
        summary: "Get similar recipes",

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],

        responses: {
          "200": {
            description: "Similar recipes retrieved successfully",
          },
          "404": {
            description: "Recipe not found",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },
    },

    // =========================
    // Favorites
    // =========================

    "/api/recipes/{id}/favorite": {
      post: {
        tags: ["Favorites"],
        summary: "Add recipe to favorites",

        security: [
          {
            sessionCookie: [],
          },
        ],

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],

        responses: {
          "201": {
            description: "Recipe added to favorites",
          },
          "401": {
            description: "Authentication required",
          },
          "404": {
            description: "Recipe not found",
          },
          "409": {
            description: "Recipe is already in favorites",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },

      delete: {
        tags: ["Favorites"],
        summary: "Remove recipe from favorites",

        security: [
          {
            sessionCookie: [],
          },
        ],

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],

        responses: {
          "200": {
            description: "Recipe removed from favorites",
          },
          "401": {
            description: "Authentication required",
          },
          "404": {
            description: "Recipe is not in favorites",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },
    },

    "/api/users/me/favorites": {
      get: {
        tags: ["Favorites"],
        summary: "Get current user's favorite recipes",

        security: [
          {
            sessionCookie: [],
          },
        ],

        responses: {
          "200": {
            description: "Favorites retrieved successfully",
          },
          "401": {
            description: "Authentication required",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },
    },


    // =========================
    // Users
    // =========================

    "/api/users/me": {
      get: {
        tags: ["Users"],
        summary: "Get current user's profile",
        description:
          "Retrieve the authenticated user's profile information, including name, email, and avatar URL.",

        security: [
          {
            sessionCookie: [],
          },
        ],

        responses: {
          "200": {
            description: "Profile retrieved successfully",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    user: {
                      type: "object",
                      properties: {
                        id: {
                          type: "string",
                          example: "cm123456",
                        },
                        name: {
                          type: "string",
                          example: "Zainab Salem",
                        },
                        email: {
                          type: "string",
                          format: "email",
                          example: "zainab@example.com",
                        },
                        avatarUrl: {
                          type: "string",
                          nullable: true,
                          example:
                            "https://example.supabase.co/storage/v1/object/public/avatars/user/avatar.webp",
                        },
                        createdAt: {
                          type: "string",
                          format: "date-time",
                          example: "2026-12-11T10:00:00.000Z",
                        },
                        updatedAt: {
                          type: "string",
                          format: "date-time",
                          example: "2026-12-11T10:00:00.000Z",
                        },
                      },
                    },
                  },
                },
                example: {
                  user: {
                    id: "cm123456",
                    name: "Zainab Salem",
                    email: "zainab@example.com",
                    avatarUrl: null,
                    createdAt: "2026-12-11T10:00:00.000Z",
                    updatedAt: "2026-12-11T10:00:00.000Z",
                  },
                },
              },
            },
          },
          "401": {
            description: "Authentication required",
          },
          "404": {
            description: "User not found",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },

      patch: {
        tags: ["Users"],
        summary: "Update current user's profile",
        description:
          "Update the authenticated user's profile name.",

        security: [
          {
            sessionCookie: [],
          },
        ],

        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name"],
                properties: {
                  name: {
                    type: "string",
                    minLength: 2,
                    maxLength: 50,
                    example: "Zainab Salem",
                  },
                },
              },
              example: {
                name: "Zainab Salem",
              },
            },
          },
        },

        responses: {
          "200": {
            description: "Profile updated successfully",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: {
                      type: "string",
                      example: "Profile updated successfully",
                    },
                    user: {
                      type: "object",
                      properties: {
                        id: { type: "string" },
                        name: { type: "string" },
                        email: {
                          type: "string",
                          format: "email",
                        },
                        avatarUrl: {
                          type: "string",
                          nullable: true,
                        },
                        createdAt: {
                          type: "string",
                          format: "date-time",
                        },
                        updatedAt: {
                          type: "string",
                          format: "date-time",
                        },
                      },
                    },
                  },
                },
                example: {
                  message: "Profile updated successfully",
                  user: {
                    id: "cm123456",
                    name: "Zainab Salem",
                    email: "zainab@example.com",
                    avatarUrl: null,
                    createdAt: "2026-12-11T10:00:00.000Z",
                    updatedAt: "2026-12-11T11:00:00.000Z",
                  },
                },
              },
            },
          },
          "400": {
            description: "Invalid name",
            content: {
              "application/json": {
                example: {
                  message: "Name must be between 2 and 50 characters",
                },
              },
            },
          },
          "401": {
            description: "Authentication required",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },
    },

    "/api/users/me/avatar": {
      post: {
        tags: ["Users"],
        summary: "Upload or replace profile avatar",
        description:
          "Upload a new profile picture or replace the existing one using Supabase Storage. Accepted formats: JPG, PNG, and WebP. Maximum file size: 5 MB.",

        security: [
          {
            sessionCookie: [],
          },
        ],

        requestBody: {
          required: true,
          content: {
            "multipart/form-data": {
              schema: {
                type: "object",
                required: ["avatar"],
                properties: {
                  avatar: {
                    type: "string",
                    format: "binary",
                    description:
                      "Profile image (JPG, PNG, or WebP). Maximum size: 5 MB.",
                  },
                },
              },
            },
          },
        },

        responses: {
          "200": {
            description: "Avatar uploaded successfully",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: {
                      type: "string",
                    },
                    user: {
                      type: "object",
                      properties: {
                        id: { type: "string" },
                        name: { type: "string" },
                        email: {
                          type: "string",
                          format: "email",
                        },
                        avatarUrl: {
                          type: "string",
                          nullable: true,
                        },
                        createdAt: {
                          type: "string",
                          format: "date-time",
                        },
                        updatedAt: {
                          type: "string",
                          format: "date-time",
                        },
                      },
                    },
                  },
                },
                example: {
                  message: "Avatar uploaded successfully",
                  user: {
                    id: "cm123456",
                    name: "Zainab Salem",
                    email: "zainab@example.com",
                    avatarUrl:
                      "https://example.supabase.co/storage/v1/object/public/avatars/cm123456/avatar.webp",
                    createdAt: "2026-12-11T10:00:00.000Z",
                    updatedAt: "2026-12-11T11:00:00.000Z",
                  },
                },
              },
            },
          },
          "400": {
            description: "No valid image selected",
            content: {
              "application/json": {
                example: {
                  message:
                    "Please select a valid image (JPG, PNG, or WebP)",
                },
              },
            },
          },
          "401": {
            description: "Authentication required",
          },
          "413": {
            description: "Image size exceeds 5 MB",
            content: {
              "application/json": {
                example: {
                  message: "Image size must not exceed 5 MB",
                },
              },
            },
          },
          "500": {
            description: "Avatar upload failed",
          },
        },
      },

      delete: {
        tags: ["Users"],
        summary: "Delete profile avatar",
        description:
          "Remove the authenticated user's profile picture from Supabase Storage and clear the avatar URL from the user profile.",

        security: [
          {
            sessionCookie: [],
          },
        ],

        responses: {
          "200": {
            description: "Avatar deleted successfully",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: {
                      type: "string",
                    },
                    user: {
                      type: "object",
                      properties: {
                        id: { type: "string" },
                        name: { type: "string" },
                        email: {
                          type: "string",
                          format: "email",
                        },
                        avatarUrl: {
                          type: "string",
                          nullable: true,
                        },
                        createdAt: {
                          type: "string",
                          format: "date-time",
                        },
                        updatedAt: {
                          type: "string",
                          format: "date-time",
                        },
                      },
                    },
                  },
                },
                example: {
                  message: "Avatar deleted successfully",
                  user: {
                    id: "cm123456",
                    name: "Zainab Salem",
                    email: "zainab@example.com",
                    avatarUrl: null,
                    createdAt: "2026-12-11T10:00:00.000Z",
                    updatedAt: "2026-12-11T12:00:00.000Z",
                  },
                },
              },
            },
          },
          "400": {
            description: "User has no avatar",
          },
          "401": {
            description: "Authentication required",
          },
          "404": {
            description: "User not found",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },
    },

    // =========================
    // Shopping List
    // =========================

    "/api/shopping-list": {
      get: {
        tags: ["Shopping List"],
        summary: "Get shopping list",
        description:
          "Returns { items: ShoppingListItem[] }. Each item includes its ingredient and the recipe it came from (recipe is null for ingredients added on their own).",

        security: [
          {
            sessionCookie: [],
          },
        ],

        responses: {
          "200": {
            description: "Shopping list retrieved successfully",
          },
          "401": {
            description: "Authentication required",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },

      post: {
        tags: ["Shopping List"],
        summary: "Add ingredient to shopping list",

        security: [
          {
            sessionCookie: [],
          },
        ],

        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["ingredientId"],
                properties: {
                  ingredientId: {
                    type: "string",
                    example: "cmtoni12p001ey8txrtslvbng",
                  },
                  amount: {
                    type: "number",
                    nullable: true,
                    example: 500,
                  },
                  unit: {
                    type: "string",
                    nullable: true,
                    example: "g",
                  },
                },
              },
            },
          },
        },

        responses: {
          "201": {
            description: "Ingredient added to shopping list",
          },
          "400": {
            description: "Ingredient id is required",
          },
          "401": {
            description: "Authentication required",
          },
          "404": {
            description: "Ingredient not found",
          },
          "409": {
            description: "Ingredient is already in shopping list",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },

      delete: {
        tags: ["Shopping List"],
        summary: "Clear shopping list",

        security: [
          {
            sessionCookie: [],
          },
        ],

        responses: {
          "200": {
            description: "Shopping list cleared",
          },
          "401": {
            description: "Authentication required",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },
    },

    "/api/shopping-list/{id}": {
      patch: {
        tags: ["Shopping List"],
        summary: "Update shopping list item",

        security: [
          {
            sessionCookie: [],
          },
        ],

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],

        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  isChecked: {
                    type: "boolean",
                    example: true,
                  },
                  amount: {
                    type: "number",
                    nullable: true,
                    example: 700,
                  },
                  unit: {
                    type: "string",
                    nullable: true,
                    example: "g",
                  },
                },
              },
              example: {
                isChecked: true,
              },
            },
          },
        },

        responses: {
          "200": {
            description: "Shopping list item updated",
          },
          "400": {
            description: "Invalid update data",
          },
          "401": {
            description: "Authentication required",
          },
          "404": {
            description: "Shopping list item not found",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },

      delete: {
        tags: ["Shopping List"],
        summary: "Delete shopping list item",

        security: [
          {
            sessionCookie: [],
          },
        ],

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],

        responses: {
          "200": {
            description: "Shopping list item deleted",
          },
          "401": {
            description: "Authentication required",
          },
          "404": {
            description: "Shopping list item not found",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },
    },

    "/api/recipes/{id}/shopping-list": {
      post: {
        tags: ["Shopping List"],
        summary: "Add recipe ingredients to shopping list",
        description:
          "Adds every ingredient of the recipe, linked to that recipe. The same ingredient can be on the list once per recipe, each with its own isChecked state.",

        security: [
          {
            sessionCookie: [],
          },
        ],

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],

        responses: {
          "201": {
            description: "Recipe ingredients added to shopping list",
          },
          "400": {
            description: "Recipe has no ingredients",
          },
          "401": {
            description: "Authentication required",
          },
          "404": {
            description: "Recipe not found",
          },
          "409": {
            description: "Recipe is already in shopping list",
          },
          "500": {
            description: "Internal server error",
          },
        },
      },
    },

    
"/api/planner/queue": {
  get: {
    tags: ["Meal Planner"],
    summary: "Get the user's meal plan queue",
    description: "Retrieve all recipes waiting to be scheduled for the authenticated user.",
    security: [{ sessionCookie: [] }],
    responses: {
      "200": {
        description: "Meal plan queue retrieved successfully",
      },
      "401": { description: "Authentication required" },
      "500": { description: "Internal server error" },
    },
  },
},

"/api/planner/queue/{recipeId}": {
  post: {
    tags: ["Meal Planner"],
    summary: "Add a recipe to the meal plan queue",
    security: [{ sessionCookie: [] }],
    parameters: [
      {
        name: "recipeId",
        in: "path",
        required: true,
        schema: { type: "string" },
        description: "The recipe ID to add to the queue",
      },
    ],
    responses: {
      "201": { description: "Recipe added to the queue successfully" },
      "400": { description: "Invalid recipe ID" },
      "401": { description: "Authentication required" },
      "404": { description: "Recipe not found" },
      "409": { description: "Recipe already exists in the queue" },
      "500": { description: "Internal server error" },
    },
  },

  delete: {
    tags: ["Meal Planner"],
    summary: "Remove a recipe from the meal plan queue",
    security: [{ sessionCookie: [] }],
    parameters: [
      {
        name: "recipeId",
        in: "path",
        required: true,
        schema: { type: "string" },
        description: "The recipe ID to remove",
      },
    ],
    responses: {
      "200": { description: "Recipe removed from the queue successfully" },
      "400": { description: "Invalid recipe ID" },
      "401": { description: "Authentication required" },
      "404": { description: "Recipe not found in the queue" },
      "500": { description: "Internal server error" },
    },
  },
},

"/api/planner/queue/{recipeId}/schedule": {
  post: {
    tags: ["Meal Planner"],
    summary: "Schedule a queued recipe",
    description: "Schedule a queued recipe for a specific date and meal type. The recipe is removed from the queue after successful scheduling.",
    security: [{ sessionCookie: [] }],
    parameters: [
      {
        name: "recipeId",
        in: "path",
        required: true,
        schema: { type: "string" },
        description: "The recipe ID to schedule",
      },
    ],
    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            type: "object",
            required: ["date", "mealTypeId"],
            properties: {
              date: {
                type: "string",
                format: "date",
                example: "2026-10-15",
              },
              mealTypeId: {
                type: "string",
                example: "cm123mealtype",
              },
            },
          },
        },
      },
    },
    responses: {
      "201": { description: "Recipe scheduled successfully" },
      "400": { description: "Invalid date or meal type" },
      "401": { description: "Authentication required" },
      "404": { description: "Recipe not in queue or meal type not found" },
      "500": { description: "Internal server error" },
    },
  },
},

"/api/planner/meals": {
  get: {
    tags: ["Meal Planner"],
    summary: "Get scheduled meals",
    description: "Retrieve the authenticated user's planned meals within a date range.",
    security: [{ sessionCookie: [] }],
    parameters: [
      {
        name: "startDate",
        in: "query",
        required: true,
        schema: { type: "string", format: "date" },
        example: "2026-10-15",
      },
      {
        name: "endDate",
        in: "query",
        required: true,
        schema: { type: "string", format: "date" },
        example: "2026-10-21",
      },
    ],
    responses: {
      "200": { description: "Scheduled meals retrieved successfully" },
      "400": { description: "Invalid date range" },
      "401": { description: "Authentication required" },
      "500": { description: "Internal server error" },
    },
  },
},

"/api/planner/meals/{plannedMealId}": {
  patch: {
    tags: ["Meal Planner"],
    summary: "Update a planned meal",
    description: "Update the scheduled date, meal type, or both for an existing planned meal.",
    security: [{ sessionCookie: [] }],
    parameters: [
      {
        name: "plannedMealId",
        in: "path",
        required: true,
        schema: { type: "string" },
        description: "The planned meal ID, not the recipe ID",
      },
    ],
    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              date: {
                type: "string",
                format: "date",
                example: "2026-10-16",
              },
              mealTypeId: {
                type: "string",
                example: "cm123mealtype",
              },
            },
            minProperties: 1,
          },
        },
      },
    },
    responses: {
      "200": { description: "Planned meal updated successfully" },
      "400": { description: "Invalid update data" },
      "401": { description: "Authentication required" },
      "404": { description: "Planned meal or meal type not found" },
      "500": { description: "Internal server error" },
    },
  },

  delete: {
    tags: ["Meal Planner"],
    summary: "Delete a planned meal",
    description: "Delete a scheduled meal belonging to the authenticated user.",
    security: [{ sessionCookie: [] }],
    parameters: [
      {
        name: "plannedMealId",
        in: "path",
        required: true,
        schema: { type: "string" },
        description: "The planned meal ID, not the recipe ID",
      },
    ],
    responses: {
      "200": { description: "Planned meal deleted successfully" },
      "400": { description: "Invalid planned meal ID" },
      "401": { description: "Authentication required" },
      "404": { description: "Planned meal not found" },
      "500": { description: "Internal server error" },
    },
  },
},

  },
};

export { swaggerUi, swaggerDocument };
