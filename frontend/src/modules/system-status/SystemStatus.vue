<script setup lang="ts">
import '@material/web/button/filled-button.js'
import '@material/web/divider/divider.js'
import '@material/web/progress/linear-progress.js'
import { onMounted, ref } from 'vue'

type Status = 'connected' | 'not-configured' | 'unavailable' | 'api-error'

const status = ref<Status | null>(null)
const loading = ref(true)

const labels: Record<Status, string> = {
  connected: 'Đã kết nối',
  'not-configured': 'Chưa cấu hình',
  unavailable: 'Không kết nối được',
  'api-error': 'Chưa kiểm tra được',
}

async function refresh() {
  loading.value = true
  try {
    const response = await fetch('/api/system/status', { cache: 'no-store' })
    const { database } = await response.json()

    if (response.ok && database === 'connected') {
      status.value = database
    } else if (response.status === 503 && (database === 'not-configured' || database === 'unavailable')) {
      status.value = database
    } else {
      status.value = 'api-error'
    }
  } catch {
    status.value = 'api-error'
  } finally {
    loading.value = false
  }
}

onMounted(refresh)
</script>

<template>
  <section class="status-card" aria-labelledby="system-status-title">
    <h1 id="system-status-title" class="md-typescale-headline-small">Trạng thái hệ thống</h1>

    <div class="status-progress">
      <md-linear-progress v-if="loading" indeterminate aria-label="Đang kiểm tra trạng thái hệ thống" />
      <md-divider v-else />
    </div>

    <dl class="status-list" aria-live="polite" :aria-busy="loading">
      <div>
        <dt class="md-typescale-body-large">API</dt>
        <dd class="status-label md-typescale-label-large" :class="{ success: !loading && status !== 'api-error', error: !loading && status === 'api-error' }">
          {{ loading ? 'Đang kiểm tra' : status === 'api-error' ? 'Không phản hồi' : 'Đang hoạt động' }}
        </dd>
      </div>
      <div>
        <dt class="md-typescale-body-large">MySQL</dt>
        <dd class="status-label md-typescale-label-large" :class="{
          success: !loading && status === 'connected',
          notice: !loading && status === 'not-configured',
          error: !loading && (status === 'unavailable' || status === 'api-error'),
        }">
          {{ loading || !status ? 'Đang kiểm tra' : labels[status] }}
        </dd>
      </div>
    </dl>

    <md-filled-button type="button" :soft-disabled.camel.prop="loading" @click="refresh">Kiểm tra lại</md-filled-button>
  </section>
</template>

<style scoped lang="scss">
.status-card {
  box-sizing: border-box;
  display: grid;
  justify-items: start;
  gap: 1rem;
  max-inline-size: 36rem;
  padding: clamp(1rem, 5vw, 2rem);
  border: 1px solid var(--md-sys-color-outline-variant);
  border-radius: var(--md-sys-shape-corner-extra-large);
  background: var(--md-sys-color-surface-container-lowest);

  h1 {
    margin: 0;
  }
}

.status-progress {
  display: grid;
  align-items: center;
  inline-size: 100%;
  min-block-size: 0.25rem;
}

.status-list {
  margin: 0;
  inline-size: 100%;

  > div {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    padding-block: 0.75rem;
    border-bottom: 1px solid var(--md-sys-color-outline-variant);
  }
}

.status-label {
  margin: 0;
  padding: 0.25rem 0.75rem;
  border-radius: var(--md-sys-shape-corner-full);
  background: var(--md-sys-color-surface-container-highest);
  color: var(--md-sys-color-on-surface-variant);

  &.success {
    background: var(--md-sys-color-tertiary-container);
    color: var(--md-sys-color-on-tertiary-container);
  }

  &.notice {
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
  }

  &.error {
    background: var(--md-sys-color-error-container);
    color: var(--md-sys-color-on-error-container);
  }
}
</style>
