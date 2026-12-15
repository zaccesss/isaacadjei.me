import type { TILEntry } from "../index"

const _rust_ownership_data_races: TILEntry = {
    id: "rust-ownership-data-races",
    title: "Rust's borrowing rules turn data races into compile errors",
    date: "2026-12-12",
    category: "Rust",
    published: true,
    body: "At any moment Rust allows either one mutable reference to a value or any number of shared ones, never both. Across threads the [`Send` and `Sync`](https://doc.rust-lang.org/book/ch16-04-extensible-concurrency-sync-and-send.html) traits extend the same rule, so sharing a counter means wrapping it in `Arc<Mutex<_>>`. The Rust book puts it plainly: this lets Rust [prevent data races at compile time](https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html). It does not stop deadlocks or logic bugs in the order threads run, only unsynchronised access to the same memory.",
    detail: [
      {
        type: "code",
        lang: "rust",
        code: `use std::thread;

fn main() {
    let mut count = 0;
    let handle = thread::spawn(|| count += 1);
    handle.join().unwrap();
    println!("{count}");
}
// error[E0373]: closure may outlive the current function, but it borrows \`count\``,
        caption: "Rejected: the thread could outlive the variable it is changing",
      },
      {
        type: "code",
        lang: "rust",
        code: `use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let count = Arc::new(Mutex::new(0));
    let handles: Vec<_> = (0..4)
        .map(|_| {
            let count = Arc::clone(&count);
            thread::spawn(move || *count.lock().unwrap() += 1)
        })
        .collect();
    for h in handles {
        h.join().unwrap();
    }
    println!("{}", *count.lock().unwrap()); // 4
}`,
        caption: "Accepted: shared ownership through Arc, exclusive access through Mutex",
      },
    ],
    tags: ["Rust", "concurrency", "memory safety"],
    source: { label: "The Rust Programming Language: Fearless Concurrency", url: "https://doc.rust-lang.org/book/ch16-00-concurrency.html" },
  }

export default _rust_ownership_data_races
