import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import TestDemo from '../TestDemo.vue'

describe('Unit-тесты', () => {
  it('Компонент отображается: на странице есть заголовок', () => {
    const wrapper = mount(TestDemo)
    expect(wrapper.find('h2').exists()).toBe(true)
    expect(wrapper.find('h2').text()).toBe('Тестовый компонент')
  })

  it('Пользовательское действие работает: после клика меняется текст', async () => {
    const wrapper = mount(TestDemo)

    await wrapper.find('#btn-change').trigger('click')
    expect(wrapper.find('.success-message').exists()).toBe(true)
    expect(wrapper.find('.success-message').text()).toBe('Текст изменен!')
  })

  it('Ошибка валидации: при пустом поле появляется сообщение об ошибке', async () => {
    const wrapper = mount(TestDemo)

    await wrapper.find('#btn-submit').trigger('click')

    const errorText = wrapper.find('.error')
    expect(errorText.exists()).toBe(true)
    expect(errorText.text()).toBe('Поле не может быть пустым')
  })
})
