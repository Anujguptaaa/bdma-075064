use("library_db");

// 1. Import cleaned data via CLI:
// mongoimport --db library_db --collection members --file assignment-1/data/members.json --jsonArray
// mongoimport --db library_db --collection books --file assignment-1/data/books.json --jsonArray
// mongoimport --db library_db --collection loans --file assignment-1/data/loans_clean.json --jsonArray

// 2. Filter + Projection + Sort: Available Technology books, newest first
db.books.find(
  { genre: "Technology", "inventory.available_copies": { $gt: 0 } },
  { _id: 1, title: 1, published_year: 1, "inventory.available_copies": 1 }
).sort({ published_year: -1 });

// 3. Counts: Total active (unreturned) loans
db.loans.countDocuments({ status: { $in: ["Checked Out", "Overdue"] } });

// 4. Filter: Members in Gurugram
db.members.find(
  { "address.city": "Gurugram" },
  { _id: 1, full_name: 1, membership_tier: 1 }
);

// 5. Relationship-aware query ($lookup): Overdue loans with member & book details
db.loans.aggregate([
  { $match: { status: "Overdue" } },
  { $lookup: { from: "members", localField: "member_id", foreignField: "_id", as: "member" } },
  { $lookup: { from: "books", localField: "book_id", foreignField: "_id", as: "book" } },
  { $unwind: "$member" },
  { $unwind: "$book" },
  {
    $project: {
      _id: 1,
      member_name: "$member.full_name",
      book_title: "$book.title",
      due_date: 1,
      fine_inr: 1
    }
  },
  { $sort: { fine_inr: -1 } }
]);
