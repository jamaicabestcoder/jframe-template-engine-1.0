<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Jframe – Modern Templating</title>
  <style>
    /* Modern, minimal reset */
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      background: #f9fafc;
      color: #1e293b;
      line-height: 1.6;
    }

    .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 2rem 1.5rem;
    }

    /* Header – clean, no gradient */
    header {
      background: white;
      border-radius: 24px;
      padding: 3rem 2rem;
      margin-bottom: 2.5rem;
      box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05), 0 8px 10px -6px rgba(0,0,0,0.02);
      text-align: center;
      border: 1px solid #eef2f6;
    }

    h1 {
      font-size: 3.2rem;
      font-weight: 600;
      letter-spacing: -0.02em;
      color: #0f172a;
      margin-bottom: 0.5rem;
    }

    .tagline {
      font-size: 1.25rem;
      color: #475569;
      margin-bottom: 2rem;
    }

    .badges {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.75rem;
    }

    .badge {
      background: #f1f5f9;
      padding: 0.5rem 1.2rem;
      border-radius: 40px;
      font-size: 0.9rem;
      font-weight: 500;
      color: #334155;
      border: 1px solid #e2e8f0;
    }

    .badge.highlight {
      background: #e6f0ff;
      border-color: #bdd3ff;
      color: #1e4fd9;
    }

    /* Grid layout */
    .content-grid {
      display: grid;
      grid-template-columns: 1fr 320px;
      gap: 2rem;
    }

    .main-content {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .sidebar {
      background: white;
      border-radius: 24px;
      padding: 1.8rem 1.5rem;
      box-shadow: 0 10px 25px -5px rgba(0,0,0,0.03), 0 8px 10px -6px rgba(0,0,0,0.02);
      border: 1px solid #eef2f6;
      height: fit-content;
      position: sticky;
      top: 1.5rem;
    }

    .card {
      background: white;
      border-radius: 24px;
      padding: 2rem;
      box-shadow: 0 10px 25px -5px rgba(0,0,0,0.03), 0 8px 10px -6px rgba(0,0,0,0.02);
      border: 1px solid #eef2f6;
    }

    h2 {
      font-size: 1.8rem;
      font-weight: 600;
      letter-spacing: -0.01em;
      color: #0f172a;
      margin-bottom: 1.2rem;
      padding-bottom: 0.6rem;
      border-bottom: 2px solid #e9edf2;
    }

    h3 {
      font-size: 1.3rem;
      font-weight: 600;
      color: #1e293b;
      margin: 2rem 0 1rem 0;
    }

    h4 {
      font-size: 1.1rem;
      font-weight: 600;
      color: #334155;
      margin: 1.5rem 0 0.5rem 0;
    }

    p {
      color: #334155;
      margin-bottom: 1rem;
    }

    a {
      color: #2563eb;
      text-decoration: none;
    }

    a:hover {
      text-decoration: underline;
    }

    /* Code blocks */
    .code-block {
      background: #1e293b;
      color: #e2e8f0;
      padding: 1.2rem 1.5rem;
      border-radius: 16px;
      margin: 1.2rem 0;
      overflow-x: auto;
      font-family: 'JetBrains Mono', 'Fira Code', monospace;
      font-size: 0.9rem;
      line-height: 1.5;
      box-shadow: inset 0 2px 4px rgba(0,0,0,0.2);
    }

    .code-comment {
      color: #94a3b8;
      font-style: italic;
    }

    .code-keyword {
      color: #f87171;
    }

    .code-string {
      color: #a3e635;
    }

    .code-function {
      color: #60a5fa;
    }

    .code-variable {
      color: #fbbf24;
    }

    /* Navigation */
    .nav-list {
      list-style: none;
    }

    .nav-item {
      margin-bottom: 0.3rem;
    }

    .nav-link {
      display: block;
      padding: 0.6rem 1rem;
      background: #f8fafc;
      border-radius: 12px;
      color: #1e293b;
      font-weight: 500;
      border-left: 3px solid transparent;
      transition: all 0.15s;
      font-size: 0.95rem;
    }

    .nav-link:hover {
      background: #eef2f6;
      border-left-color: #94a3b8;
      text-decoration: none;
    }

    .nav-link.active {
      background: #eef2f6;
      border-left-color: #2563eb;
      font-weight: 600;
    }

    .example-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
      margin: 1.5rem 0;
    }

    .example-card {
      background: #f8fafc;
      padding: 1.5rem;
      border-radius: 20px;
      border-left: 4px solid #94a3b8;
    }

    .syntax-highlight {
      background: #f1f5f9;
      padding: 0.2rem 0.5rem;
      border-radius: 6px;
      font-family: monospace;
      font-weight: 600;
      color: #0f172a;
      border: 1px solid #e2e8f0;
    }

    .feature-list {
      list-style: none;
      margin: 1rem 0;
    }

    .feature-list li {
      padding: 0.3rem 0 0.3rem 1.8rem;
      position: relative;
    }

    .feature-list li::before {
      content: "✓";
      position: absolute;
      left: 0;
      color: #2563eb;
      font-weight: 700;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin: 1.5rem 0;
      font-size: 0.95rem;
    }

    th {
      text-align: left;
      padding: 0.8rem 0.5rem 0.5rem 0.5rem;
      background: #f8fafc;
      font-weight: 600;
      border-bottom: 2px solid #d1d9e6;
    }

    td {
      padding: 0.6rem 0.5rem;
      border-bottom: 1px solid #e9edf2;
    }

    tr:hover td {
      background: #fafcfc;
    }

    .api-table td:first-child {
      font-family: monospace;
      font-weight: 500;
    }

    footer {
      text-align: center;
      padding: 3rem 1rem 1rem;
      color: #64748b;
      font-size: 0.9rem;
    }

    /* Responsive */
    @media (max-width: 800px) {
      .content-grid {
        grid-template-columns: 1fr;
      }
      .example-grid {
        grid-template-columns: 1fr;
      }
      h1 {
        font-size: 2.4rem;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>Jframe</h1>
      <p class="tagline">Lightweight, modern templating with two‑way binding</p>
      <div class="badges">
        <span class="badge highlight">Two‑way data binding</span>
        <span class="badge">Conditionals [[#if]]</span>
        <span class="badge">Loops [[#each]]</span>
        <span class="badge">Automatic escaping</span>
        <span class="badge">DOM integration</span>
      </div>
    </header>

    <div class="content-grid">
      <main class="main-content">
        <!-- Overview -->
        <section class="card" id="overview">
          <h2>Overview</h2>
          <p>Jframe is a minimal JavaScript templating engine that compiles templates into fast, reusable functions. It supports conditionals, loops, and seamless two‑way data binding – all with a tiny footprint.</p>
          <ul class="feature-list">
            <li><strong>Simple syntax</strong> – <code class="syntax-highlight">[[variable]]</code> for escaped output, <code class="syntax-highlight">[[[raw]]]</code> for unescaped.</li>
            <li><strong>Directives</strong> – <code class="syntax-highlight">[[#if condition]] ... [[/if]]</code> and <code class="syntax-highlight">[[#each items]] ... [[/each]]</code>.</li>
            <li><strong>Two‑way binding</strong> – sync form elements with your data using the <code>data-bind</code> attribute.</li>
            <li><strong>DOM updates</strong> – render directly into an element and update later with new context.</li>
          </ul>
        </section>

        <!-- Installation -->
        <section class="card" id="installation">
          <h2>Installation</h2>
          <div class="code-block">
            <span class="code-comment">// Import the default instance</span><br>
            <span class="code-keyword">import</span> { jframe } <span class="code-keyword">from</span> <span class="code-string">'./jframe/index.js'</span>;<br><br>
            <span class="code-comment">// Or create a new instance</span><br>
            <span class="code-keyword">import</span> { Jframe } <span class="code-keyword">from</span> <span class="code-string">'./jframe/index.js'</span>;<br>
            <span class="code-keyword">const</span> engine = <span class="code-keyword">new</span> <span class="code-function">Jframe</span>();
          </div>
        </section>

        <!-- Basic Usage -->
        <section class="card" id="basic-usage">
          <h2>Basic usage</h2>
          <h3>Render a string</h3>
          <div class="code-block">
            <span class="code-keyword">const</span> template = <span class="code-string">'&lt;h1&gt;Hello [[ name ]]!&lt;/h1&gt;'</span>;<br>
            <span class="code-keyword">const</span> html = jframe.<span class="code-function">render</span>(template, { name: <span class="code-string">'World'</span> });<br>
            <span class="code-comment">// html → '&lt;h1&gt;Hello World!&lt;/h1&gt;'</span>
          </div>

          <h3>Render into a DOM element</h3>
          <div class="example-grid">
            <div class="example-card">
              <h4 style="margin-top:0;">HTML</h4>
              <div class="code-block" style="background:#2d3748;">
                &lt;div id=<span class="code-string">"app"</span>&gt;<br>
                &nbsp;&nbsp;&lt;p&gt;Hello [[ user.name ]]&lt;/p&gt;<br>
                &nbsp;&nbsp;&lt;p&gt;You have [[ notifications.length ]] notifications&lt;/p&gt;<br>
                &lt;/div&gt;
              </div>
            </div>
            <div class="example-card">
              <h4 style="margin-top:0;">JavaScript</h4>
              <div class="code-block" style="background:#2d3748;">
                <span class="code-keyword">const</span> el = document.<span class="code-function">getElementById</span>(<span class="code-string">'app'</span>);<br>
                jframe.<span class="code-function">render</span>(el, {<br>
                &nbsp;&nbsp;user: { name: <span class="code-string">'Alice'</span> },<br>
                &nbsp;&nbsp;notifications: []<br>
                });
              </div>
            </div>
          </div>
        </section>

        <!-- Template Syntax -->
        <section class="card" id="syntax">
          <h2>Template syntax</h2>

          <h3>Variables</h3>
          <p><strong>Escaped (safe):</strong> <code class="syntax-highlight">[[ variable ]]</code> – converts <code>&lt;&gt;</code> etc. to HTML entities.</p>
          <p><strong>Raw (unsafe):</strong> <code class="syntax-highlight">[[[ variable ]]]</code> – outputs unescaped HTML. Use only with trusted content.</p>
          <div class="code-block">
            &lt;p&gt;Hello [[ user.name ]]&lt;/p&gt;<br>
            &lt;div&gt;[[[ article.body ]]]&lt;/div&gt;
          </div>

          <h3>Conditionals</h3>
          <div class="code-block">
            [[#if user.isLoggedIn]]<br>
            &nbsp;&nbsp;&lt;p&gt;Welcome back, [[ user.name ]]!&lt;/p&gt;<br>
            [[/if]]<br><br>
            [[#if (eq user.role <span class="code-string">"admin"</span>)]]<br>
            &nbsp;&nbsp;&lt;button&gt;Admin panel&lt;/button&gt;<br>
            [[/if]]
          </div>

          <h4>Comparison operators</h4>
          <table>
            <thead><tr><th>Operator</th><th>Description</th><th>Example</th></tr></thead>
            <tbody>
              <tr><td><code>(eq a b)</code></td><td>a === b</td><td><code>(eq user.role "admin")</code></td></tr>
              <tr><td><code>(neq a b)</code></td><td>a !== b</td><td><code>(neq status "pending")</code></td></tr>
              <tr><td><code>(gt a b)</code></td><td>a > b</td><td><code>(gt user.age 18)</code></td></tr>
              <tr><td><code>(gte a b)</code></td><td>a >= b</td><td><code>(gte score 100)</code></td></tr>
              <tr><td><code>(lt a b)</code></td><td>a < b</td><td><code>(lt items.length 10)</code></td></tr>
              <tr><td><code>(lte a b)</code></td><td>a <= b</td><td><code>(lte count max)</code></td></tr>
              <tr><td><code>(and a b)</code></td><td>a && b</td><td><code>(and isActive isVerified)</code></td></tr>
              <tr><td><code>(or a b)</code></td><td>a || b</td><td><code>(or isAdmin isModerator)</code></td></tr>
            </tbody>
          </table>

          <h3>Loops</h3>
          <div class="code-block">
            &lt;ul&gt;<br>
            &nbsp;&nbsp;[[#each items]]<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&lt;li&gt;[[ this.name ]] (index [[ @index ]])&lt;/li&gt;<br>
            &nbsp;&nbsp;[[/each]]<br>
            &lt;/ul&gt;
          </div>
          <p>Inside an <code>[[#each]]</code> block, <code>this</code> refers to the current item, and <code>@index</code> gives the 0‑based index.</p>
        </section>

        <!-- Two-Way Data Binding -->
        <section class="card" id="data-binding">
          <h2>Two‑way data binding</h2>
          <p>Enable binding by passing <code>true</code> as the third argument to <code>.render()</code> when using a DOM element. Then use the <code>data-bind="path.to.property"</code> attribute on form elements.</p>
          <div class="code-block">
            <span class="code-comment">// Enable binding</span><br>
            jframe.<span class="code-function">render</span>(element, context, <span class="code-keyword">true</span>);
          </div>
          <div class="code-block">
            &lt;input type=<span class="code-string">"text"</span> data-bind=<span class="code-string">"user.name"</span> placeholder=<span class="code-string">"Name"</span>&gt;<br>
            &lt;input type=<span class="code-string">"checkbox"</span> data-bind=<span class="code-string">"user.subscribed"</span>&gt; Subscribe<br>
            &lt;textarea data-bind=<span class="code-string">"user.bio"</span>&gt;&lt;/textarea&gt;<br>
            &lt;select data-bind=<span class="code-string">"user.country"</span>&gt;<br>
            &nbsp;&nbsp;&lt;option value=<span class="code-string">"us"</span>&gt;US&lt;/option&gt;<br>
            &nbsp;&nbsp;&lt;option value=<span class="code-string">"uk"</span>&gt;UK&lt;/option&gt;<br>
            &lt;/select&gt;
          </div>
          <p>Changes in the input update the context automatically; updates to the context (via <code>.update()</code>) refresh the input values.</p>
        </section>

        <!-- Advanced Features -->
        <section class="card" id="advanced">
          <h2>Advanced features</h2>
          <h3>Updating a rendered element</h3>
          <div class="code-block">
            <span class="code-comment">// Initial render</span><br>
            jframe.<span class="code-function">render</span>(element, { name: <span class="code-string">'Alice'</span> });<br><br>
            <span class="code-comment">// Later update with new data</span><br>
            jframe.<span class="code-function">update</span>(element, { name: <span class="code-string">'Bob'</span> });
          </div>

          <h3>Manual compilation & caching</h3>
          <div class="code-block">
            <span class="code-keyword">const</span> compiled = jframe.<span class="code-function">compile</span>(<span class="code-string">'&lt;p&gt;[[ message ]]&lt;/p&gt;'</span>);<br>
            <span class="code-keyword">const</span> html1 = jframe.<span class="code-function">render</span>(compiled, { message: <span class="code-string">'Hello'</span> });<br>
            <span class="code-keyword">const</span> html2 = jframe.<span class="code-function">render</span>(compiled, { message: <span class="code-string">'World'</span> });
          </div>
          <p>The engine automatically caches compiled templates when you use the string-based <code>.render()</code> method.</p>

          <h3>Cleanup</h3>
          <div class="code-block">
            <span class="code-comment">// Remove all bindings and clear caches</span><br>
            jframe.<span class="code-function">destroy</span>();
          </div>
        </section>

        <!-- Best Practices -->
        <section class="card" id="best-practices">
          <h2>Best practices</h2>
          <h3>Security</h3>
          <p>Always use the escaped syntax <code class="syntax-highlight">[[variable]]</code> for any user‑provided content. Raw output <code class="syntax-highlight">[[[html]]]</code> should be reserved for trusted HTML you generate yourself.</p>
          <div class="code-block">
            <span class="code-comment">// ✅ Safe</span><br>
            &lt;p&gt;[[ userInput ]]&lt;/p&gt;<br><br>
            <span class="code-comment">// ⚠️ Only with sanitized content</span><br>
            &lt;div&gt;[[[ trustedHtml ]]]&lt;/div&gt;
          </div>

          <h3>Performance</h3>
          <p>Reuse compiled templates when rendering the same template multiple times. Use <code>.update()</code> to refresh an already rendered element instead of re‑rendering from scratch.</p>

          <h3>Error handling</h3>
          <div class="code-block">
            <span class="code-keyword">try</span> {<br>
            &nbsp;&nbsp;jframe.<span class="code-function">render</span>(template, context);<br>
            } <span class="code-keyword">catch</span> (err) {<br>
            &nbsp;&nbsp;console.<span class="code-function">error</span>(<span class="code-string">'Render failed:'</span>, err.message);<br>
            }
          </div>
        </section>
      </main>

      <!-- Sidebar -->
      <aside class="sidebar">
        <nav>
          <h3 style="margin-top:0; border-bottom: none; font-size:1.2rem;">Contents</h3>
          <ul class="nav-list">
            <li class="nav-item"><a class="nav-link" href="#overview">Overview</a></li>
            <li class="nav-item"><a class="nav-link" href="#installation">Installation</a></li>
            <li class="nav-item"><a class="nav-link" href="#basic-usage">Basic usage</a></li>
            <li class="nav-item"><a class="nav-link" href="#syntax">Template syntax</a></li>
            <li class="nav-item"><a class="nav-link" href="#data-binding">Two‑way binding</a></li>
            <li class="nav-item"><a class="nav-link" href="#advanced">Advanced features</a></li>
            <li class="nav-item"><a class="nav-link" href="#best-practices">Best practices</a></li>
          </ul>
        </nav>

        <div style="margin-top: 2rem;">
          <h3 style="font-size:1.2rem;">API quick reference</h3>
          <table class="api-table">
            <tr><td><code>compile(str)</code></td><td>→ Function</td></tr>
            <tr><td><code>render(str|el, ctx, bind?)</code></td><td>→ String|Element</td></tr>
            <tr><td><code>update(el, newCtx)</code></td><td>→ Element</td></tr>
            <tr><td><code>destroy()</code></td><td>→ void</td></tr>
          </table>
        </div>

        <div style="margin-top: 2rem;">
          <h3 style="font-size:1.2rem;">Common patterns</h3>
          <ul class="feature-list" style="margin-top:0.5rem;">
            <li>Form validation display</li>
            <li>Dynamic class names</li>
            <li>Pagination</li>
            <li>Nested data access</li>
            <li>Conditional UI</li>
          </ul>
        </div>
      </aside>
    </div>

    <footer>
      <p>Jframe documentation – clean, minimal, and effective.</p>
    </footer>
  </div>

  <script>
    // Smooth scroll for anchor links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        const id = link.getAttribute('href').substring(1);
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Active link highlighting on scroll
    const sections = document.querySelectorAll('.card');
    const navLinks = document.querySelectorAll('.nav-link');
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 150 && rect.bottom >= 150) current = section.id;
      });
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) link.classList.add('active');
      });
    });
  </script>
</body>
</html>