import { reactive, watch } from 'vue'

const savedCart = localStorage.getItem('shopco_cart')
const initialItems = savedCart ? JSON.parse(savedCart) : []

export const cartStore = reactive({
  items: initialItems,

  addItem(product) {
    // Check if same product with same size and color already exists
    const existing = this.items.find(
      item => item.name === product.name && item.size === product.size && item.color === product.color
    )
    if (existing) {
      existing.quantity += product.quantity
    } else {
      this.items.push({ ...product, id: Date.now() })
    }
  },

  removeItem(id) {
    this.items = this.items.filter(item => item.id !== id)
  },

  incrementQuantity(id) {
    const item = this.items.find(item => item.id === id)
    if (item) item.quantity++
  },

  decrementQuantity(id) {
    const item = this.items.find(item => item.id === id)
    if (item && item.quantity > 1) {
      item.quantity--
    }
  },

  get totalItems() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0)
  },

  get totalPrice() {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  },

  clearCart() {
    this.items = []
  }
})

watch(() => cartStore.items, (newItems) => {
  localStorage.setItem('shopco_cart', JSON.stringify(newItems))
}, { deep: true })
