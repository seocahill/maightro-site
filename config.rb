# Activate and configure extensions
# https://middlemanapp.com/advanced/configuration/#configuring-extensions

activate :autoprefixer do |prefix|
  prefix.browsers = "last 2 versions"
end

activate :livereload

# Layouts
# https://middlemanapp.com/basics/layouts/

# Per-page layout changes
page '/*.xml', layout: false
page '/*.json', layout: false
page '/*.txt', layout: false

# With alternative layout
# page '/path/to/file.html', layout: 'other_layout'

# Proxy pages
# https://middlemanapp.com/advanced/dynamic-pages/

# proxy(
#   '/this-page-has-no-template.html',
#   '/template-file.html',
#   locals: {
#     which_fake_page: 'Rendering a fake page with a local variable'
#   },
# )

# Helpers
# Methods defined in the helpers block are available in templates
# https://middlemanapp.com/basics/helper-methods/

# helpers do
#   def some_helper
#     'Helping'
#   end
# end

# Build-specific configuration
# https://middlemanapp.com/advanced/configuration/#environment-specific-settings

# configure :build do
#   activate :minify_css
#   activate :minify_javascript
# end
set :markdown_engine, :redcarpet
set :markdown, :fenced_code_blocks => true, :smartypants => true, :tables => true, :with_toc_data => true

activate :external_pipeline,
  name: :tailwind,
  command: "npx tailwindcss -i ./source/stylesheets/site.css -o ./dist/stylesheets/site.css #{"--watch" unless build?}",
  latency: 2,
  source: "./dist/"

activate :blog do |blog|
  blog.name = "articles"
  blog.prefix = "articles"
  blog.layout = "article_layout"
  blog.sources = "{title}.html"
  blog.permalink = "{title}.html"
end

# Old addresses that were shared before the pages were renamed
redirect "case.html", to: "/proposal.html"
redirect "reports/minister-summary.html", to: "/reports/summary.html"

# Old article addresses. These can't use `redirect`, which runs before the blog
# extension and so would be read as blog posts; this runs after it.
class ArticleRedirects
  OLD = { "articles/about.html" => "/articles/motivation.html" }

  def initialize(app)
    @app = app
  end

  def manipulate_resource_list(resources)
    resources + OLD.map { |from, to| Middleman::Sitemap::Extensions::RedirectResource.new(@app.sitemap, from, to) }
  end
end
app.sitemap.register_resource_list_manipulator(:article_redirects, ArticleRedirects.new(app), 90)
