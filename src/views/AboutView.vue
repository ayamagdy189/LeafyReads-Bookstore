<template>
  <!-- Hero / Header -->
  <section class="py-5 text-center" style="background: var(--bg-primary);">
    <div class="container">
      <h1 class="display-4 fw-bold mb-3" style="color: var(--text-primary);">Empowering Readers. Supporting Authors.</h1>
      <p class="lead text-muted mb-0">Transparent book journeys from writer to reader, powered by community.</p>
    </div>
  </section>

  <!-- Our Story -->
  <section class="py-5" style="background: var(--bg-secondary);">
    <div class="container">
      <h2 class="text-center mb-4">Our Story</h2>
      <div class="row align-items-center g-4">
        <div class="col-lg-6">
          <p class="lead mb-4" style="color: var(--text-primary);">
            Born out of a love of stories, Leafy Reads connects independent authors and publishers
            directly with readers and bookstores. We believe in transparent publishing,
            empowering local writers, and providing thoughtful recommendations that nourish minds.
          </p>
          <router-link to="/books" class="btn btn-primary">Discover Our Books</router-link>
        </div>
        <div class="col-lg-6">
          <div class="d-flex gap-3 justify-content-lg-end justify-content-start">
            <img src="/src/assets/cover.jpg" alt="Bookshelf" style="width: 140px; height: 220px; object-fit: cover; border-radius: 20px;" />
            <img src="/src/assets/baf492fe73cb582e274a662b6b14ae68.jpg" alt="Reading" style="width: 140px; height: 220px; object-fit: cover; border-radius: 20px;" />
            <img src="/src/assets/logo.png" alt="Leafy Reads" style="width: 140px; height: 220px; object-fit: cover; border-radius: 20px; background: var(--primary-lightest);" />
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Identity, Vision and Values header -->
  <section class="py-5" style="background: linear-gradient(135deg, var(--primary-lightest), #FFFFFF);">
    <div class="container text-center">
      <div class="mb-2 text-uppercase small" style="color: var(--text-primary);">About Us</div>
      <h2 class="mb-4">Our Identity, Vision and Values</h2>

      <!-- Values strip -->
      <div class="mx-auto mb-5 p-4"
           style="max-width: 900px; background: var(--bg-secondary); border-radius: 16px; box-shadow: var(--shadow-md);">
        <div class="row gx-3 gy-3">
          <div class="col-6 col-md-3">
            <div class="p-3 rounded text-center" style="background: var(--primary-lightest);">
              <div class="mb-2">
                <i class="bi bi-bookmark-star-fill" style="font-size: 2rem; color: var(--primary-color);"></i>
              </div>
              <div class="small fw-semibold" style="color: var(--text-primary);">Curation</div>
            </div>
          </div>
          <div class="col-6 col-md-3">
            <div class="p-3 rounded text-center" style="background: var(--primary-lightest);">
              <div class="mb-2">
                <i class="bi bi-handshake-fill" style="font-size: 2rem; color: var(--primary-color);"></i>
              </div>
              <div class="small fw-semibold" style="color: var(--text-primary);">Trust & Fairness</div>
            </div>
          </div>
          <div class="col-6 col-md-3">
            <div class="p-3 rounded text-center" style="background: var(--primary-lightest);">
              <div class="mb-2">
                <i class="bi bi-tree-fill" style="font-size: 2rem; color: var(--primary-color);"></i>
              </div>
              <div class="small fw-semibold" style="color: var(--text-primary);">Sustainability</div>
            </div>
          </div>
          <div class="col-6 col-md-3">
            <div class="p-3 rounded text-center" style="background: var(--primary-lightest);">
              <div class="mb-2">
                <i class="bi bi-lightbulb-fill" style="font-size: 2rem; color: var(--primary-color);"></i>
              </div>
              <div class="small fw-semibold" style="color: var(--text-primary);">Innovation</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Vision & Mission -->
      <div class="row g-4 justify-content-center">
        <div class="col-md-6">
          <div class="p-4 h-100 rounded" style="background: var(--bg-secondary); box-shadow: var(--shadow-sm);">
            <div class="d-flex align-items-center mb-2">
              <i class="bi bi-eye-fill me-2" style="font-size: 1.5rem; color: var(--primary-color);"></i>
              <h5 class="mb-0">Vision</h5>
            </div>
            <p class="mb-0" style="color: var(--text-primary);">
              To be the region's leading hub for quality books and author discovery,
              fostering vibrant reading communities and healthy publishing ecosystems.
            </p>
          </div>
        </div>
        <div class="col-md-6">
          <div class="p-4 h-100 rounded" style="background: var(--bg-secondary); box-shadow: var(--shadow-sm);">
            <div class="d-flex align-items-center mb-2">
              <i class="bi bi-bullseye me-2" style="font-size: 1.5rem; color: var(--primary-color);"></i>
              <h5 class="mb-0">Mission</h5>
            </div>
            <p class="mb-0" style="color: var(--text-primary);">
              To connect readers with exceptional books, and empower authors through
              fair exposure, clear data, and tools that help stories reach the right audience.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Meet Our Team -->
  <section class="py-5" style="background: var(--bg-primary);">
    <div class="container text-center">
      <div class="text-uppercase small mb-2" style="color: var(--text-primary);">Meet Our Team</div>
      <h2 class="mb-4">Our Team</h2>

      <div class="row g-4 justify-content-center">
        <div class="col-6 col-md-3">
          <div class="card h-100 text-center">
            <div class="card-body">
              <img class="rounded-circle mb-3" alt="Finance & Admin" style="width: 96px; height: 96px; object-fit: cover;"
                   src="https://i.pravatar.cc/96?img=12" />
              <h6 class="mb-1">ISAAQ</h6>
              <div class="small mb-2" style="color: var(--text-primary);">Finance & Admin</div>
              <p class="small mb-0" style="color: var(--text-primary);">Building strong foundations for a sustainable bookstore business.</p>
            </div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="card h-100 text-center">
            <div class="card-body">
              <img class="rounded-circle mb-3" alt="Operations & Logistics" style="width: 96px; height: 96px; object-fit: cover;"
                   src="https://i.pravatar.cc/96?img=32" />
              <h6 class="mb-1">ERIC</h6>
              <div class="small mb-2" style="color: var(--text-primary);">Operations & Logistics</div>
              <p class="small mb-0" style="color: var(--text-primary);">Ensuring books move smoothly from publishers to readers.</p>
            </div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="card h-100 text-center">
            <div class="card-body">
              <img class="rounded-circle mb-3" alt="Curation & Partnerships" style="width: 96px; height: 96px; object-fit: cover;"
                   src="https://i.pravatar.cc/96?img=5" />
              <h6 class="mb-1">KENNETH</h6>
              <div class="small mb-2" style="color: var(--text-primary);">Curation & Partnerships</div>
              <p class="small mb-0" style="color: var(--text-primary);">Building trusted partnerships and curating outstanding titles.</p>
            </div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="card h-100 text-center">
            <div class="card-body">
              <img class="rounded-circle mb-3" alt="Liaison & Communications" style="width: 96px; height: 96px; object-fit: cover;"
                   src="https://i.pravatar.cc/96?img=47" />
              <h6 class="mb-1">MERCY</h6>
              <div class="small mb-2" style="color: var(--text-primary);">Liaison & Communications</div>
              <p class="small mb-0" style="color: var(--text-primary);">Connecting Leafy Reads with readers, partners, and communities.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- FAQ Section -->
  <section class="py-5" style="background: var(--bg-secondary);">
    <div class="container">
      <div class="text-center mb-5">
        <div class="text-uppercase small mb-2" style="color: var(--text-primary);">Got Questions?</div>
        <h2 class="mb-3">Frequently Asked Questions</h2>
        <p style="color: var(--text-primary);">Find answers to common questions about our bookstore</p>
      </div>

      <div class="row justify-content-center">
        <div class="col-lg-8">
          <div class="accordion" id="faqAccordion">
            <!-- Question 1 -->
            <div class="accordion-item mb-3" style="border-radius: 12px; overflow: hidden; border: 1px solid var(--primary-light);">
              <h2 class="accordion-header" id="headingOne">
                <button
                  class="accordion-button"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseOne"
                  aria-expanded="true"
                  aria-controls="collapseOne"
                  style="background: var(--primary-lightest); color: var(--text-primary); font-weight: 600;"
                >
                  <i class="bi bi-question-circle me-2" style="color: var(--primary-color);"></i>
                  How do I search for books in your bookstore?
                </button>
              </h2>
              <div
                id="collapseOne"
                class="accordion-collapse collapse show"
                aria-labelledby="headingOne"
                data-bs-parent="#faqAccordion"
              >
                <div class="accordion-body" style="background: var(--bg-primary);">
                  You can search for books using our search bar at the top of the page. Simply type the book title, author name, or keywords related to the book you're looking for. You can also browse books by category, author, or use our advanced filters to find exactly what you need.
                </div>
              </div>
            </div>

            <!-- Question 2 -->
            <div class="accordion-item mb-3" style="border-radius: 12px; overflow: hidden; border: 1px solid var(--primary-light);">
              <h2 class="accordion-header" id="headingTwo">
                <button
                  class="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseTwo"
                  aria-expanded="false"
                  aria-controls="collapseTwo"
                  style="background: var(--primary-lightest); color: var(--text-primary); font-weight: 600;"
                >
                  <i class="bi bi-question-circle me-2" style="color: var(--primary-color);"></i>
                  Can I view detailed information about a book before purchasing?
                </button>
              </h2>
              <div
                id="collapseTwo"
                class="accordion-collapse collapse"
                aria-labelledby="headingTwo"
                data-bs-parent="#faqAccordion"
              >
                <div class="accordion-body" style="background: var(--bg-primary);">
                  Absolutely! Click on any book from our catalog to view its detailed page. You'll find the book description, author information, publication year, tags, and cover image. This helps you make an informed decision about your reading choices.
                </div>
              </div>
            </div>

            <!-- Question 3 -->
            <div class="accordion-item mb-3" style="border-radius: 12px; overflow: hidden; border: 1px solid var(--primary-light);">
              <h2 class="accordion-header" id="headingThree">
                <button
                  class="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseThree"
                  aria-expanded="false"
                  aria-controls="collapseThree"
                  style="background: var(--primary-lightest); color: var(--text-primary); font-weight: 600;"
                >
                  <i class="bi bi-question-circle me-2" style="color: var(--primary-color);"></i>
                  How can I learn more about the authors?
                </button>
              </h2>
              <div
                id="collapseThree"
                class="accordion-collapse collapse"
                aria-labelledby="headingThree"
                data-bs-parent="#faqAccordion"
              >
                <div class="accordion-body" style="background: var(--bg-primary);">
                  You can browse our authors section to see all authors in our collection. Click on any author's name to view their profile, biography, and all books they've written. This helps you discover new works by your favorite authors or explore new writers.
                </div>
              </div>
            </div>

            <!-- Question 4 -->
            <div class="accordion-item mb-3" style="border-radius: 12px; overflow: hidden; border: 1px solid var(--primary-light);">
              <h2 class="accordion-header" id="headingFour">
                <button
                  class="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseFour"
                  aria-expanded="false"
                  aria-controls="collapseFour"
                  style="background: var(--primary-lightest); color: var(--text-primary); font-weight: 600;"
                >
                  <i class="bi bi-question-circle me-2" style="color: var(--primary-color);"></i>
                  What types of books do you offer?
                </button>
              </h2>
              <div
                id="collapseFour"
                class="accordion-collapse collapse"
                aria-labelledby="headingFour"
                data-bs-parent="#faqAccordion"
              >
                <div class="accordion-body" style="background: var(--bg-primary);">
                  We offer a diverse collection of books across various genres. Our catalog includes fiction, non-fiction, fantasy, science fiction, mystery, romance, and many more. Each book is carefully curated to ensure quality. You can filter books by tags to find books in your preferred genre.
                </div>
              </div>
            </div>

            <!-- Question 5 -->
            <div class="accordion-item mb-3" style="border-radius: 12px; overflow: hidden; border: 1px solid var(--primary-light);">
              <h2 class="accordion-header" id="headingFive">
                <button
                  class="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseFive"
                  aria-expanded="false"
                  aria-controls="collapseFive"
                  style="background: var(--primary-lightest); color: var(--text-primary); font-weight: 600;"
                >
                  <i class="bi bi-question-circle me-2" style="color: var(--primary-color);"></i>
                  How do you ensure book quality and curation?
                </button>
              </h2>
              <div
                id="collapseFive"
                class="accordion-collapse collapse"
                aria-labelledby="headingFive"
                data-bs-parent="#faqAccordion"
              >
                <div class="accordion-body" style="background: var(--bg-primary);">
                  Quality curation is one of our core values. Our team carefully reviews and selects books from independent authors and publishers. We focus on transparent publishing practices, supporting local writers, and providing thoughtful recommendations. Every book in our catalog meets our quality standards.
                </div>
              </div>
            </div>

            <!-- Question 6 -->
            <div class="accordion-item mb-3" style="border-radius: 12px; overflow: hidden; border: 1px solid var(--primary-light);">
              <h2 class="accordion-header" id="headingSix">
                <button
                  class="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseSix"
                  aria-expanded="false"
                  aria-controls="collapseSix"
                  style="background: var(--primary-lightest); color: var(--text-primary); font-weight: 600;"
                >
                  <i class="bi bi-question-circle me-2" style="color: var(--primary-color);"></i>
                  Can I find books by publication year?
                </button>
              </h2>
              <div
                id="collapseSix"
                class="accordion-collapse collapse"
                aria-labelledby="headingSix"
                data-bs-parent="#faqAccordion"
              >
                <div class="accordion-body" style="background: var(--bg-primary);">
                  Yes! Each book in our catalog includes its publication year. You can see this information on the book's detail page. This helps you find classic literature, recent releases, or books from specific time periods that interest you.
                </div>
              </div>
            </div>

            <!-- Question 7 -->
            <div class="accordion-item mb-3" style="border-radius: 12px; overflow: hidden; border: 1px solid var(--primary-light);">
              <h2 class="accordion-header" id="headingSeven">
                <button
                  class="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseSeven"
                  aria-expanded="false"
                  aria-controls="collapseSeven"
                  style="background: var(--primary-lightest); color: var(--text-primary); font-weight: 600;"
                >
                  <i class="bi bi-question-circle me-2" style="color: var(--primary-color);"></i>
                  What makes Leafy Reads different from other bookstores?
                </button>
              </h2>
              <div
                id="collapseSeven"
                class="accordion-collapse collapse"
                aria-labelledby="headingSeven"
                data-bs-parent="#faqAccordion"
              >
                <div class="accordion-body" style="background: var(--bg-primary);">
                  Leafy Reads connects independent authors and publishers directly with readers. We believe in transparent publishing, empowering local writers, and fostering vibrant reading communities. Our platform provides clear data and tools that help stories reach the right audience, creating a healthy publishing ecosystem.
                </div>
              </div>
            </div>

            <!-- Question 8 -->
            <div class="accordion-item mb-3" style="border-radius: 12px; overflow: hidden; border: 1px solid var(--primary-light);">
              <h2 class="accordion-header" id="headingEight">
                <button
                  class="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseEight"
                  aria-expanded="false"
                  aria-controls="collapseEight"
                  style="background: var(--primary-lightest); color: var(--text-primary); font-weight: 600;"
                >
                  <i class="bi bi-question-circle me-2" style="color: var(--primary-color);"></i>
                  How can I stay updated with new books and authors?
                </button>
              </h2>
              <div
                id="collapseEight"
                class="accordion-collapse collapse"
                aria-labelledby="headingEight"
                data-bs-parent="#faqAccordion"
              >
                <div class="accordion-body" style="background: var(--bg-primary);">
                  Visit our website regularly to discover new additions to our catalog. Browse our books and authors sections to see the latest additions. Our curated collection is constantly growing, so check back often to find new stories and discover talented authors.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>




