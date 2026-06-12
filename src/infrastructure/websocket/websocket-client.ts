// WebSocket client wrapper — handles reconnection and typed subscriptions
type MessageHandler<T = unknown> = (data: T) => void

export class WebSocketClient {
  socket: WebSocket | null = null
  handlers = new Map<string, Set<MessageHandler>>()
  reconnectTimer: ReturnType<typeof setTimeout> | null = null
  reconnectDelay = 3000
  url: string

  constructor(url: string) {
    this.url = url
  }

  connect() {
    this.socket = new WebSocket(this.url)

    this.socket.onmessage = (event: MessageEvent<string>) => {
      const { type, data } = JSON.parse(event.data) as { type: string; data: unknown }
      this.handlers.get(type)?.forEach((handler) => handler(data))
    }

    this.socket.onclose = () => {
      this.reconnectTimer = setTimeout(() => this.connect(), this.reconnectDelay)
    }
  }

  subscribe<T>(event: string, handler: MessageHandler<T>) {
    if (!this.handlers.has(event)) this.handlers.set(event, new Set())
    this.handlers.get(event)!.add(handler as MessageHandler)
    return () => this.handlers.get(event)?.delete(handler as MessageHandler)
  }

  send(type: string, data: unknown) {
    this.socket?.send(JSON.stringify({ type, data }))
  }

  disconnect() {
    if (this.reconnectTimer) clearTimeout(this.reconnectTimer)
    this.socket?.close()
    this.socket = null
  }
}
