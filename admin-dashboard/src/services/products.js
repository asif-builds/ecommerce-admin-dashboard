import { supabase } from "../supabase.js";

export const fetchProducts = async ({ queryKey }) => {
  const [_key, search, page, sortBy, sortOrder, categoryFilter, statusFilter] =
    queryKey;
  const pageSize = 10;
  const from = (page - 1) * pageSize;
  const to = from + pageSize;

  let query = supabase
    .from("products")
    .select("*", { count: "exact" })
    .order(sortBy, { ascending: sortOrder === "asc" })
    .range(from, to);

  if (search && search.trim() !== "") {
    query = query.or(`name.ilike.%${search}%,category.ilike.%${search}%`);
  }
  if (categoryFilter && categoryFilter.trim() != "") {
    query = query.eq("category", categoryFilter);
  }

  if (statusFilter && statusFilter.trim() != "") {
    query = query.eq("status", statusFilter);
  }
  const { data, error, count } = await query;

  if (error) throw new Error(error.message);

  return { data, count };
};
export const fetchCustomers = async ({ queryKey }) => {
  const [_key, search, page, sortBy, sortOrder, statusFilter] = queryKey;
  const pageSize = 10;
  const from = (page - 1) * pageSize;
  const to = from + pageSize;

  let query = supabase
    .from("customers")
    .select("*", { count: "exact" })
    .order(sortBy, { ascending: sortOrder === "asc" })
    .range(from, to);

  if (search && search.trim() != "") {
    query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%`);
  }
  if (statusFilter && statusFilter.trim() != "") {
    query = query.eq("status", statusFilter);
  }
  const { data, error, count } = await query;
  if (error) throw new Error(error.message);

  return { data, count };
};

export const fetchOrders = async ({ queryKey }) => {
  const [_key, search, page, sortBy, sortOrder, statusFilter] = queryKey;
  const pageSize = 10;
  const from = (page - 1) * pageSize;
  const to = from + pageSize;

  let query = supabase
    .from("orders")
    .select("*", { count: "exact" })
    .order(sortBy, { ascending: sortOrder === "asc" })
    .range(from, to);

  if (search && search.trim() != "") {
    query = query.or(`order_number.ilike.%${search}%,status.ilike.%${search}%`);
  }
  if (statusFilter && statusFilter.trim() != "") {
    query = query.eq("status", statusFilter);
  }

  const { data, error, count } = await query;
  if (error) throw new Error(error.message);
  return { data, count };
};

export const deleteProduct = async (id) => {
  const { error } = await supabase.from("products").delete().eq("id", id);

  if (error) {
    console.error("Error deleting product:", error);
    throw new Error(error.message);
  }

  return { success: true };
};

export const createProduct = async (product) => {
  const { error } = await supabase
    .from("products")
    .insert([product])
    .select()
    .single();

  if (error) throw new Error(error.message);
  return product;
};
