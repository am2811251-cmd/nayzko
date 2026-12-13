/* =================================
   NAYZKO DATABASE CONNECTION
================================= */

(function () {
  const SUPABASE_URL = "https://trohpxnitoxnrzbndnha.supabase.co";
  const SUPABASE_KEY = "sb_publishable_4XdlsmIVue1Omm0ltArn0g_Ztxe0da-";

  if (!window.supabase) {
    console.error("Supabase library not loaded");
    return;
  }

  window.NAYZKO_DB = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY,
    {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    }
  );
})();

/* =================================
   AUTHENTICATION
================================= */

window.NAYZKO_AUTH = {

  async getSession() {
    return await window.NAYZKO_DB.auth.getSession();
  },

  async getUser() {
    return await window.NAYZKO_DB.auth.getUser();
  },

  async login(email, password) {
    return await window.NAYZKO_DB.auth.signInWithPassword({
      email,
      password
    });
  },

  async logout() {
    return await window.NAYZKO_DB.auth.signOut();
  },

  async register(email, password, metadata) {
    return await window.NAYZKO_DB.auth.signUp({
      email,
      password,
      options: {
        data: metadata
      }
    });
  }
};

/* =================================
   PRODUCTS
================================= */

window.NAYZKO_PRODUCTS = {

  async getActive() {
    return await window.NAYZKO_DB
      .from("products")
      .select("*, stores(name)")
      .eq("active", true);
  },

  async getMyProducts() {
    const { data: userData, error: userError } =
      await window.NAYZKO_DB.auth.getUser();

    if (userError || !userData.user) {
      return {
        data: null,
        error: userError || new Error("يجب تسجيل الدخول")
      };
    }

    const { data: store, error: storeError } =
      await window.NAYZKO_DB
        .from("stores")
        .select("id")
        .eq("user_id", userData.user.id)
        .eq("approved", true)
        .single();

    if (storeError) {
      return { data: null, error: storeError };
    }

    return await window.NAYZKO_DB
      .from("products")
      .select("*")
      .eq("store_id", store.id);
  },

  async add(product) {
    return await window.NAYZKO_DB
      .from("products")
      .insert(product)
      .select();
  }
};

/* =================================
   STORES
================================= */

window.NAYZKO_STORES = {

  async getMyStore() {
    const { data: userData, error: userError } =
      await window.NAYZKO_DB.auth.getUser();

    if (userError || !userData.user) {
      return {
        data: null,
        error: userError || new Error("يجب تسجيل الدخول")
      };
    }

    return await window.NAYZKO_DB
      .from("stores")
      .select("*")
      .eq("user_id", userData.user.id)
      .single();
  }
};

/* =================================
   BULK PRODUCT IMPORT
================================= */

window.NAYZKO_IMPORT = {

  async addMany(products) {
    if (!Array.isArray(products) || products.length === 0) {
      return {
        data: null,
        error: new Error("لا توجد منتجات للاستيراد")
      };
    }

    const { data: userData, error: userError } =
      await window.NAYZKO_DB.auth.getUser();

    if (userError || !userData.user) {
      return {
        data: null,
        error: userError || new Error("يجب تسجيل الدخول")
      };
    }

    const { data: store, error: storeError } =
      await window.NAYZKO_DB
        .from("stores")
        .select("id")
        .eq("user_id", userData.user.id)
        .eq("approved", true)
        .single();

    if (storeError || !store) {
      return {
        data: null,
        error: storeError || new Error("المتجر غير مقبول")
      };
    }

    const rows = products.map(product => ({
      ...product,
      store_id: store.id,
      active: false
    }));

    return await window.NAYZKO_DB
      .from("products")
      .insert(rows)
      .select();
  }
};

console.log("NAYZKO database module loaded");
