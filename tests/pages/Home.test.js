import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import Home from '../../src/pages/Home.vue'

describe('Home.vue', () => {
  beforeEach(() => {
    // creates a fresh Pinia instance and makes it active
    setActivePinia(createPinia())
  })

  it('renders the home page content', () => {
    const wrapper = mount(Home)
    expect(wrapper.text()).toContain('Home Page')
    expect(wrapper.text()).toContain('Welcome to the home page!')
  })

  it('displays the counter from Pinia store', () => {
    const wrapper = mount(Home)
    // Initial count is 0
    expect(wrapper.text()).toContain('Count: 0')
    expect(wrapper.text()).toContain('Double Count: 0')
  })

  it('increments the counter when button is clicked', async () => {
    const wrapper = mount(Home)
    const button = wrapper.find('button')
    await button.trigger('click')
    expect(wrapper.text()).toContain('Count: 1')
    expect(wrapper.text()).toContain('Double Count: 2')
  })
})
