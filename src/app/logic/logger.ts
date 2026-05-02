import { LogEntry, LogLevel } from '../../types';

export class Logger {
  private static instance: Logger;
  private logs: LogEntry[] = [];
  private listeners: ((logs: LogEntry[]) => void)[] = [];

  private constructor() {}

  public static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  public subscribe(callback: (logs: LogEntry[]) => void) {
    this.listeners.push(callback);
    callback([...this.logs]);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  public log(level: LogLevel, title: string, details: any) {
    const entry: LogEntry = {
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      level,
      title,
      details: typeof details === 'string' ? details : JSON.stringify(details, null, 2)
    };
    this.logs.unshift(entry);
    this.notify();
  }

  private notify() {
    this.listeners.forEach(l => l([...this.logs]));
  }

  public clear() {
    this.logs = [];
    this.notify();
  }

  public getLogs() {
    return [...this.logs];
  }
}
