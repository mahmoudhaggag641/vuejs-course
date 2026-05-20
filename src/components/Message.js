import { h, ref } from 'vue'

export default {
  setup() {
    const ok = ref(true)

    const yesStyle = {
      fontFamily: 'monospace',
      fontSize: '22px',
      padding: '14px 22px',
      background: '#42b883',
      color: 'white',
      borderRadius: '8px',
      display: 'inline-block',
    }
    const noStyle = {
      fontFamily: 'monospace',
      fontSize: '22px',
      color: '#ff7b72',
    }

    return () =>
      ok.value
        ? h('div', { style: yesStyle }, 'yes')
        : h('span', { style: noStyle }, 'no')
  },
}
