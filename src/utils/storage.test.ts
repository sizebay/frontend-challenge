import { loadTasks, saveTasks, generateId } from "./storage";
import type { Task } from "../types/task";

describe("Storage Utils", () => {
  // Limpa localStorage antes de cada teste
  beforeEach(() => {
    localStorage.clear();
  });

  describe("loadTasks", () => {
    it("should return empty array when localStorage is empty", () => {
      const tasks = loadTasks();
      expect(tasks).toEqual([]);
    });

    it("should load tasks from localStorage", () => {
      const mockTasks: Task[] = [
        {
          id: "1",
          title: "Test Task",
          completed: false,
          createdAt: new Date("2024-01-01"),
          updatedAt: new Date("2024-01-01"),
        },
      ];

      localStorage.setItem("sizebay-tasks", JSON.stringify(mockTasks));

      const tasks = loadTasks();
      expect(tasks).toHaveLength(1);
      expect(tasks[0].id).toBe("1");
      expect(tasks[0].title).toBe("Test Task");
      expect(tasks[0].completed).toBe(false);
    });

    it("should parse dates correctly", () => {
      const mockTasks = [
        {
          id: "1",
          title: "Test",
          completed: false,
          createdAt: "2024-01-01T00:00:00.000Z",
          updatedAt: "2024-01-01T00:00:00.000Z",
        },
      ];

      localStorage.setItem("sizebay-tasks", JSON.stringify(mockTasks));

      const tasks = loadTasks();
      expect(tasks[0].createdAt).toBeInstanceOf(Date);
      expect(tasks[0].updatedAt).toBeInstanceOf(Date);
    });

    it("should return empty array on invalid JSON", () => {
      localStorage.setItem("sizebay-tasks", "invalid json");
      const tasks = loadTasks();
      expect(tasks).toEqual([]);
    });

    it("should handle localStorage errors gracefully", () => {
      // Mock localStorage.getItem to throw error
      const originalGetItem = Storage.prototype.getItem;
      Storage.prototype.getItem = jest.fn(() => {
        throw new Error("Storage error");
      });

      const tasks = loadTasks();
      expect(tasks).toEqual([]);

      // Restore original
      Storage.prototype.getItem = originalGetItem;
    });
  });

  describe("saveTasks", () => {
    it("should save tasks to localStorage", () => {
      const mockTasks: Task[] = [
        {
          id: "1",
          title: "Test Task",
          completed: false,
          createdAt: new Date("2024-01-01"),
          updatedAt: new Date("2024-01-01"),
        },
      ];

      saveTasks(mockTasks);

      const stored = localStorage.getItem("sizebay-tasks");
      expect(stored).toBeTruthy();

      const parsed = JSON.parse(stored!);
      expect(parsed).toHaveLength(1);
      expect(parsed[0].id).toBe("1");
      expect(parsed[0].title).toBe("Test Task");
    });

    it("should save empty array", () => {
      saveTasks([]);

      const stored = localStorage.getItem("sizebay-tasks");
      expect(stored).toBe("[]");
    });

    it("should handle localStorage errors gracefully", () => {
      // Mock localStorage.setItem to throw error
      const originalSetItem = Storage.prototype.setItem;
      Storage.prototype.setItem = jest.fn(() => {
        throw new Error("Storage error");
      });

      const mockTasks: Task[] = [
        {
          id: "1",
          title: "Test",
          completed: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      // Should not throw
      expect(() => saveTasks(mockTasks)).not.toThrow();

      // Restore original
      Storage.prototype.setItem = originalSetItem;
    });

    it("should overwrite existing tasks", () => {
      const firstTasks: Task[] = [
        {
          id: "1",
          title: "First",
          completed: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      const secondTasks: Task[] = [
        {
          id: "2",
          title: "Second",
          completed: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      saveTasks(firstTasks);
      saveTasks(secondTasks);

      const loaded = loadTasks();
      expect(loaded).toHaveLength(1);
      expect(loaded[0].id).toBe("2");
      expect(loaded[0].title).toBe("Second");
    });
  });

  describe("generateId", () => {
    it("should generate a unique string ID", () => {
      const id = generateId();
      expect(typeof id).toBe("string");
      expect(id.length).toBeGreaterThan(0);
    });

    it("should generate different IDs on subsequent calls", () => {
      const id1 = generateId();
      const id2 = generateId();
      expect(id1).not.toBe(id2);
    });

    it("should include timestamp in ID", () => {
      const id = generateId();
      const timestamp = id.split("-")[0];
      expect(Number(timestamp)).toBeGreaterThan(0);
    });

    it("should include random string in ID", () => {
      const id = generateId();
      const parts = id.split("-");
      expect(parts).toHaveLength(2);
      expect(parts[1].length).toBeGreaterThan(0);
    });
  });

  describe("Integration: save and load", () => {
    it("should save and load tasks correctly", () => {
      const originalTasks: Task[] = [
        {
          id: "1",
          title: "Task 1",
          completed: false,
          createdAt: new Date("2024-01-01"),
          updatedAt: new Date("2024-01-01"),
        },
        {
          id: "2",
          title: "Task 2",
          completed: true,
          createdAt: new Date("2024-01-02"),
          updatedAt: new Date("2024-01-02"),
        },
      ];

      saveTasks(originalTasks);
      const loadedTasks = loadTasks();

      expect(loadedTasks).toHaveLength(2);
      expect(loadedTasks[0].id).toBe("1");
      expect(loadedTasks[1].id).toBe("2");
      expect(loadedTasks[0].completed).toBe(false);
      expect(loadedTasks[1].completed).toBe(true);
    });
  });
});
