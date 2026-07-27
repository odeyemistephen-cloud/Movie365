function FAQ() {
  const faqs = [
    {
      question: "What is MovieTube?",
      answer:
        "MovieTube is a movie discovery application where you can browse popular movies, search for titles, watch official trailers, and discover similar movies.",
    },
    {
      question: "Can I watch full movies on MovieTube?",
      answer:
        "No. MovieTube provides official trailers and movie information. Full movies are not streamed through the application.",
    },
    {
      question: "Where does the movie information come from?",
      answer:
        "Movie information, ratings, posters, and trailers are provided through The Movie Database (TMDb) API.",
    },
    {
      question: "Why can't I find some movies?",
      answer:
        "Some movies may not be available due to regional restrictions or because they are not included in the TMDb database.",
    },
    {
      question: "Do I need an account to use MovieTube?",
      answer:
        "No. You can browse and search movies without creating an account.",
    },
    {
      question: "Can I save my favorite movies?",
      answer:
        "This feature will be available in a future update with a personal watchlist.",
    },
  ];

  return (
    <section className="container mx-auto px-4 py-16">
      <h2 className="mb-10 text-center text-4xl font-bold dark:text-white">
        Frequently Asked Questions
      </h2>

      <div className="mx-auto max-w-4xl space-y-4">
        {faqs.map((faq, index) => (
          <details
            key={index}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-md dark:border-gray-700 dark:bg-gray-800"
          >
            <summary className="cursor-pointer text-lg font-semibold dark:text-white">
              {faq.question}
            </summary>

            <p className="mt-3 text-gray-600 dark:text-gray-300 leading-7">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default FAQ;