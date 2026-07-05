/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Brand, Category, Color, Size, Product, StockItem, User, Role } from './types';
import {
  INITIAL_BRANDS,
  INITIAL_CATEGORIES,
  INITIAL_COLORS,
  INITIAL_SIZES,
  INITIAL_PRODUCTS,
  INITIAL_STOCK,
  INITIAL_USERS
} from './initialData';

// Component imports
import LoginScreen from './components/LoginScreen';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import BrandCrud from './components/BrandCrud';
import CategoryCrud from './components/CategoryCrud';
import ColorCrud from './components/ColorCrud';
import SizeCrud from './components/SizeCrud';
import ProductCrud from './components/ProductCrud';
import WarehouseModule from './components/WarehouseModule';
import UserCrud from './components/UserCrud';

// Icons for the main panel
import { 
  ShieldCheck, 
  RefreshCw, 
  HelpCircle, 
  Briefcase, 
  ChevronRight, 
  AlertCircle,
  Database
} from 'lucide-react';

export default function App() {
  // Global States loaded from localStorage (persistent simulated DB)
  const [brands, setBrands] = useState<Brand[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [colors, setColors] = useState<Color[]>([]);
  const [sizes, setSizes] = useState<Size[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [stock, setStock] = useState<StockItem[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  // Auth & UI States
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState('almacen'); // Default main view: Warehouse
  const [resetNotification, setResetNotification] = useState('');

  // 1. Initialize data from localStorage or default static templates
  useEffect(() => {
    const localBrands = localStorage.getItem('sdc_brands');
    const localCategories = localStorage.getItem('sdc_categories');
    const localColors = localStorage.getItem('sdc_colors');
    const localSizes = localStorage.getItem('sdc_sizes');
    const localProducts = localStorage.getItem('sdc_products');
    const localStock = localStorage.getItem('sdc_stock');
    const localUsers = localStorage.getItem('sdc_users');
    const localCurrentUser = localStorage.getItem('sdc_current_user');

    if (localBrands) setBrands(JSON.parse(localBrands));
    else {
      setBrands(INITIAL_BRANDS);
      localStorage.setItem('sdc_brands', JSON.stringify(INITIAL_BRANDS));
    }

    let loadedCategories = INITIAL_CATEGORIES;
    if (localCategories) {
      const parsed = JSON.parse(localCategories);
      const merged = [...parsed];
      INITIAL_CATEGORIES.forEach(initCat => {
        if (!merged.some(c => c.id === initCat.id)) {
          merged.push(initCat);
        }
      });
      loadedCategories = merged;
      localStorage.setItem('sdc_categories', JSON.stringify(merged));
    } else {
      localStorage.setItem('sdc_categories', JSON.stringify(INITIAL_CATEGORIES));
    }
    setCategories(loadedCategories);

    if (localColors) setColors(JSON.parse(localColors));
    else {
      setColors(INITIAL_COLORS);
      localStorage.setItem('sdc_colors', JSON.stringify(INITIAL_COLORS));
    }

    if (localSizes) setSizes(JSON.parse(localSizes));
    else {
      setSizes(INITIAL_SIZES);
      localStorage.setItem('sdc_sizes', JSON.stringify(INITIAL_SIZES));
    }

    let loadedProducts = INITIAL_PRODUCTS;
    if (localProducts) {
      const parsed = JSON.parse(localProducts);
      const repaired = parsed.map((p: any) => {
        if (p.imageUrl === 'https://images.unsplash.com/photo-1587563871167-1ee9c131fbf4?w=600&auto=format&fit=crop&q=60') {
          return { ...p, imageUrl: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&auto=format&fit=crop&q=60' };
        }
        if (p.imageUrl === 'https://images.unsplash.com/photo-1603808033192-082d6f74b30d?w=600&auto=format&fit=crop&q=60') {
          return { ...p, imageUrl: 'https://images.unsplash.com/photo-1562183241-b937e95585b6?w=600&auto=format&fit=crop&q=60' };
        }
        return p;
      });
      const merged = [...repaired];
      INITIAL_PRODUCTS.forEach(initProd => {
        if (!merged.some(p => p.id === initProd.id)) {
          merged.push(initProd);
        }
      });
      loadedProducts = merged;
      localStorage.setItem('sdc_products', JSON.stringify(merged));
    } else {
      localStorage.setItem('sdc_products', JSON.stringify(INITIAL_PRODUCTS));
    }
    setProducts(loadedProducts);

    let loadedStock = INITIAL_STOCK;
    if (localStock) {
      const parsed = JSON.parse(localStock);
      const merged = [...parsed];
      INITIAL_STOCK.forEach(initSt => {
        if (!merged.some(s => s.id === initSt.id)) {
          merged.push(initSt);
        }
      });
      loadedStock = merged;
      localStorage.setItem('sdc_stock', JSON.stringify(merged));
    } else {
      localStorage.setItem('sdc_stock', JSON.stringify(INITIAL_STOCK));
    }
    setStock(loadedStock);

    if (localUsers) setUsers(JSON.parse(localUsers));
    else {
      setUsers(INITIAL_USERS);
      localStorage.setItem('sdc_users', JSON.stringify(INITIAL_USERS));
    }

    if (localCurrentUser) {
      const parsedUser = JSON.parse(localCurrentUser);
      setCurrentUser(parsedUser);
      if (parsedUser.role === 'Administrador') {
        setCurrentView('usuarios');
      } else {
        setCurrentView('almacen');
      }
    }
  }, []);

  // 2. State-change persistence listeners
  const saveBrands = (newBrands: Brand[]) => {
    setBrands(newBrands);
    localStorage.setItem('sdc_brands', JSON.stringify(newBrands));
  };

  const saveCategories = (newCats: Category[]) => {
    setCategories(newCats);
    localStorage.setItem('sdc_categories', JSON.stringify(newCats));
  };

  const saveColors = (newColors: Color[]) => {
    setColors(newColors);
    localStorage.setItem('sdc_colors', JSON.stringify(newColors));
  };

  const saveSizes = (newSizes: Size[]) => {
    setSizes(newSizes);
    localStorage.setItem('sdc_sizes', JSON.stringify(newSizes));
  };

  const saveProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem('sdc_products', JSON.stringify(newProducts));
  };

  const saveStock = (newStock: StockItem[]) => {
    setStock(newStock);
    localStorage.setItem('sdc_stock', JSON.stringify(newStock));
  };

  const saveUsers = (newUsers: User[]) => {
    setUsers(newUsers);
    localStorage.setItem('sdc_users', JSON.stringify(newUsers));
  };

  // Helper Reset simulated DB to pristine initial values
  const handleResetDatabase = () => {
    if (window.confirm('¿Estás seguro de que deseas restablecer la base de datos simulada a sus valores originales de prueba? Se perderán los registros que hayas creado.')) {
      setBrands(INITIAL_BRANDS);
      localStorage.setItem('sdc_brands', JSON.stringify(INITIAL_BRANDS));

      setCategories(INITIAL_CATEGORIES);
      localStorage.setItem('sdc_categories', JSON.stringify(INITIAL_CATEGORIES));

      setColors(INITIAL_COLORS);
      localStorage.setItem('sdc_colors', JSON.stringify(INITIAL_COLORS));

      setSizes(INITIAL_SIZES);
      localStorage.setItem('sdc_sizes', JSON.stringify(INITIAL_SIZES));

      setProducts(INITIAL_PRODUCTS);
      localStorage.setItem('sdc_products', JSON.stringify(INITIAL_PRODUCTS));

      setStock(INITIAL_STOCK);
      localStorage.setItem('sdc_stock', JSON.stringify(INITIAL_STOCK));

      setUsers(INITIAL_USERS);
      localStorage.setItem('sdc_users', JSON.stringify(INITIAL_USERS));

      setResetNotification('Base de datos restablecida con éxito.');
      setTimeout(() => setResetNotification(''), 4000);
    }
  };

  // Session handling
  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('sdc_current_user', JSON.stringify(user));
    // Set default view on login based on role permissions
    if (user.role === 'Administrador') {
      setCurrentView('usuarios');
    } else {
      setCurrentView('almacen');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('sdc_current_user');
  };

  // --- CRUD Handlers ---

  // Brand CRUD handlers
  const handleAddBrand = (name: string, description: string, status: 'Activo' | 'Inactivo') => {
    const newBrand: Brand = {
      id: `b-${Date.now()}`,
      name,
      description,
      status
    };
    saveBrands([...brands, newBrand]);
  };

  const handleEditBrand = (id: string, name: string, description: string, status: 'Activo' | 'Inactivo') => {
    saveBrands(brands.map((b) => (b.id === id ? { ...b, name, description, status } : b)));
  };

  const handleDeleteBrand = (id: string) => {
    saveBrands(brands.filter((b) => b.id !== id));
    // Clean up products and stock associated if required? Keeping it loose.
  };

  // Category CRUD handlers
  const handleAddCategory = (name: string, description: string) => {
    const newCat: Category = {
      id: `c-${Date.now()}`,
      name,
      description
    };
    saveCategories([...categories, newCat]);
  };

  const handleEditCategory = (id: string, name: string, description: string) => {
    saveCategories(categories.map((c) => (c.id === id ? { ...c, name, description } : c)));
  };

  const handleDeleteCategory = (id: string) => {
    saveCategories(categories.filter((c) => c.id !== id));
  };

  // Color CRUD handlers
  const handleAddColor = (name: string, hex: string) => {
    const newColor: Color = {
      id: `col-${Date.now()}`,
      name,
      hex
    };
    saveColors([...colors, newColor]);
  };

  const handleEditColor = (id: string, name: string, hex: string) => {
    saveColors(colors.map((c) => (c.id === id ? { ...c, name, hex } : c)));
  };

  const handleDeleteColor = (id: string) => {
    saveColors(colors.filter((c) => c.id !== id));
  };

  // Size CRUD handlers
  const handleAddSize = (value: number, gender: 'Dama' | 'Caballero' | 'Unisex') => {
    const newSize: Size = {
      id: `s-${value}-${gender.toLowerCase()}`,
      value,
      gender
    };
    // Ensure unique for the combination of value and gender, and sort by value
    const updated = [...sizes.filter((s) => !(s.value === value && s.gender === gender)), newSize].sort((a, b) => a.value - b.value);
    saveSizes(updated);
  };

  const handleDeleteSize = (id: string) => {
    saveSizes(sizes.filter((s) => s.id !== id));
  };

  // Product CRUD handlers
  const handleAddProduct = (pPayload: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      id: `p-${Date.now()}`,
      ...pPayload
    };
    saveProducts([...products, newProduct]);
  };

  const handleEditProduct = (id: string, pPayload: Omit<Product, 'id'>) => {
    saveProducts(products.map((p) => (p.id === id ? { ...p, ...pPayload } : p)));
  };

  const handleDeleteProduct = (id: string) => {
    saveProducts(products.filter((p) => p.id !== id));
    // CASCADE DELETE stock items that are orphans
    saveStock(stock.filter((item) => item.productId !== id));
  };

  // Warehouse/Stock Handlers
  const handleAddStock = (itemPayload: Omit<StockItem, 'id'>) => {
    const newStockItem: StockItem = {
      id: `st-${Date.now()}`,
      ...itemPayload
    };
    saveStock([...stock, newStockItem]);
  };

  const handleEditStock = (id: string, updatedFields: Partial<StockItem>) => {
    saveStock(stock.map((item) => (item.id === id ? { ...item, ...updatedFields } : item)));
  };

  const handleDeleteStock = (id: string) => {
    saveStock(stock.filter((item) => item.id !== id));
  };

  // User/Employee Management Handlers (Administrador)
  const handleAddUser = (uName: string, fullName: string, uRole: Role, uEmail: string) => {
    const newUser: User = {
      id: `u-${Date.now()}`,
      username: uName,
      name: fullName,
      role: uRole,
      email: uEmail
    };
    saveUsers([...users, newUser]);
  };

  const handleEditUser = (id: string, fullName: string, uRole: Role, uEmail: string) => {
    const updated = users.map((u) => (u.id === id ? { ...u, name: fullName, role: uRole, email: uEmail } : u));
    saveUsers(updated);

    // If we updated the currently logged in user, refresh their session details too!
    if (currentUser && currentUser.id === id) {
      const updatedSelf = { ...currentUser, name: fullName, role: uRole, email: uEmail };
      setCurrentUser(updatedSelf);
      localStorage.setItem('sdc_current_user', JSON.stringify(updatedSelf));
    }
  };

  const handleDeleteUser = (id: string) => {
    saveUsers(users.filter((u) => u.id !== id));
  };

  // --- RENDER MAIN BODY ---
  if (!currentUser) {
    return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
  }

  // Active view helper
  const renderCurrentView = () => {
    // Role-based view guards to strictly restrict user accesses
    let effectiveView = currentView;
    if (currentUser.role === 'Administrador') {
      effectiveView = 'usuarios';
    } else if (currentUser.role === 'Empleado') {
      effectiveView = 'almacen';
    } else if (currentUser.role === 'Gerente' && effectiveView === 'usuarios') {
      effectiveView = 'almacen';
    }

    switch (effectiveView) {
      case 'almacen':
        return (
          <WarehouseModule
            stock={stock}
            products={products}
            brands={brands}
            categories={categories}
            colors={colors}
            sizes={sizes}
            onAddStock={handleAddStock}
            onEditStock={handleEditStock}
            onDeleteStock={handleDeleteStock}
            userRole={currentUser.role}
          />
        );
      case 'producto':
        return (
          <ProductCrud
            products={products}
            brands={brands}
            categories={categories}
            colors={colors}
            sizes={sizes}
            onAddProduct={handleAddProduct}
            onEditProduct={handleEditProduct}
            onDeleteProduct={handleDeleteProduct}
            userRole={currentUser.role}
          />
        );
      case 'categoria':
        return (
          <CategoryCrud
            categories={categories}
            onAddCategory={handleAddCategory}
            onEditCategory={handleEditCategory}
            onDeleteCategory={handleDeleteCategory}
            userRole={currentUser.role}
          />
        );
      case 'tallas':
        return (
          <SizeCrud
            sizes={sizes}
            onAddSize={handleAddSize}
            onDeleteSize={handleDeleteSize}
            userRole={currentUser.role}
          />
        );
      case 'colores':
        return (
          <ColorCrud
            colors={colors}
            onAddColor={handleAddColor}
            onEditColor={handleEditColor}
            onDeleteColor={handleDeleteColor}
            userRole={currentUser.role}
          />
        );
      case 'marca':
        return (
          <BrandCrud
            brands={brands}
            onAddBrand={handleAddBrand}
            onEditBrand={handleEditBrand}
            onDeleteBrand={handleDeleteBrand}
            userRole={currentUser.role}
          />
        );
      case 'usuarios':
        return (
          <UserCrud
            users={users}
            onAddUser={handleAddUser}
            onEditUser={handleEditUser}
            onDeleteUser={handleDeleteUser}
            currentUser={currentUser}
          />
        );
      default:
        return <div className="p-8 font-mono text-xs">Error: Sección no encontrada.</div>;
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between font-sans bg-[#f9fafb]" id="app-root-layout">
      
      {/* 1. SMALL COMPLIANT HEADER */}
      <Header
        currentUser={currentUser}
        onLogout={handleLogout}
        onToggleSidebar={() => setIsSidebarOpen(true)}
      />

      {/* 2. HAMBURGER SLIDEOUT SIDEBAR */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        currentView={currentView}
        onSelectView={setCurrentView}
        userRole={currentUser.role}
      />

      {/* 3. MAIN WORKSPACE CONTENT */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8" id="app-workspace">
        

        {/* Dynamic Rendered Component View */}
        <div className="animate-fade-in" id="workspace-dynamic-render">
          {renderCurrentView()}
        </div>
      </main>

      {/* 4. SIMPLE COMPLIANT FOOTER */}
      <Footer />
    </div>
  );
}
