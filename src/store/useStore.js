import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useThemeStore = create(
  persist(
    (set) => ({
      theme: 'light',
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      setTheme: (theme) => set({ theme }),
    }),
    { name: 'fluid-scholar-theme' }
  )
);

export const useExpenseStore = create(
  persist(
    (set, get) => ({
      expenses: [
        { id: 1, name: 'Artisan Coffee & Croissant', location: 'Starbucks Campus', amount: -12.50, category: 'Food', date: '2024-10-24', icon: 'local_cafe' },
        { id: 2, name: 'Late Night Uber', location: 'Library to Dorm', amount: -8.90, category: 'Transport', date: '2024-10-24', icon: 'directions_car' },
        { id: 3, name: 'Advanced Calculus II Text', location: 'Campus Bookstore', amount: -185.00, category: 'Study', date: '2024-10-23', icon: 'menu_book' },
        { id: 4, name: 'Cinema Ticket - Dune 2', location: 'AMC Downtown', amount: -15.00, category: 'Entertainment', date: '2024-10-23', icon: 'movie' },
        { id: 5, name: 'Spotify Premium', location: 'Monthly Subscription', amount: -9.99, category: 'Subscriptions', date: '2024-10-22', icon: 'music_note' },
        { id: 6, name: 'Campus Shuttle Pass', location: 'University Transit', amount: -45.00, category: 'Transport', date: '2024-10-21', icon: 'directions_bus' },
        { id: 7, name: 'Grocery Run', location: 'Trader Joe\'s', amount: -67.30, category: 'Food', date: '2024-10-21', icon: 'shopping_cart' },
        { id: 8, name: 'Study Group Pizza', location: 'Domino\'s', amount: -22.50, category: 'Food', date: '2024-10-20', icon: 'local_pizza' },
      ],
      addExpense: (expense) =>
        set((state) => ({
          expenses: [{ ...expense, id: Date.now() }, ...state.expenses],
        })),
      deleteExpense: (id) =>
        set((state) => ({
          expenses: state.expenses.filter((e) => e.id !== id),
        })),
    }),
    { name: 'fluid-scholar-expenses' }
  )
);

export const useBudgetStore = create(
  persist(
    (set) => ({
      totalBalance: 196064.00,
      totalBudget: 2450.00,
      totalSpent: 1668.20,
      remaining: 781.80,
      dailyAllowance: 25.21,
      semesterFund: 4200.00,
      scholarshipSavings: 8500.00,
      categories: [
        { name: 'Food & Dining', spent: 420, budget: 600, icon: 'restaurant', color: '#4a40e0' },
        { name: 'Entertainment', spent: 185, budget: 16000, icon: 'movie', color: '#9795ff' },
        { name: 'Subscriptions', spent: 112, budget: 85, icon: 'subscriptions', color: '#b80438' },
        { name: 'Study Materials', spent: 120, budget: 300, icon: 'menu_book', color: '#00675e' },
        { name: 'Transportation', spent: 85, budget: 12000, icon: 'directions_car', color: '#7ae7d8' },
      ],
      adjustments: [
        { id: 1, title: "Increased 'Food & Dining'", date: 'Oct 12, 2024', type: 'Manually Adjusted', amount: '+₹8,000.00' },
        { id: 2, title: 'Balance Transferred', date: 'Oct 05, 2024', type: 'AI Recommendation', amount: 'Optimized', detail: '4 categories updated' },
        { id: 3, title: 'Savings Transfer', date: 'Oct 01, 2024', type: 'Recurring Task', amount: '-₹16,000.00', detail: 'Sent to Goal' },
      ],
      updateFinancials: (updates) => set((state) => ({ ...state, ...updates })),
    }),
    { name: 'fluid-scholar-budget' }
  )
);

export const useSettingsStore = create(
  persist(
    (set) => ({
      profile: {
        name: 'Alex Rivera',
        email: 'alex.rivera@scholar.edu',
        role: 'Sophomore Year',
        university: 'MIT',
        phone: '+91 98765 43210',
        major: 'Computer Science',
        studentId: 'ST-2024-001',
        avatar: null,
      },
      notifications: true,
      currency: 'INR',
      toggleNotifications: () =>
        set((state) => ({ notifications: !state.notifications })),
      setCurrency: (currency) => set({ currency }),
      setProfile: (updates) =>
        set((state) => ({ profile: { ...state.profile, ...updates } })),
    }),
    { name: 'fluid-scholar-settings' }
  )
);
