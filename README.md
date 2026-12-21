# CAP setup

The two posts, introduction, About page and links are suggested copy. Replace anything that doesn't reflect your own experience before going live. Remove the sample posts if you don't want them online. Never commit private drafts, reader submissions, credentials or workplace material to a public repository.

## First setup

1. For an alias-only blog, check your GitHub username, profile, commit name and email before uploading. Use a separate alias account if appropriate.
2. For a personal Pages site, use a repository named YOURUSERNAME.github.io. Copy the contents of this folder to the repository root, including the folders beginning with underscores. Don't upload the ZIP itself. Set url in _config.yml to "https://YOURUSERNAME.github.io". Leave baseurl empty. For a project site set baseurl to "/REPOSITORY" instead.
3. To test locally with Ruby and Bundler installed, run `bundle install` and `bundle exec jekyll serve` in this folder. Open the address it prints. Check the filters, article links and RSS. Restart after editing _config.yml.
4. When ready for public access, enable Pages in the repository settings using the main branch and root folder. Check the Pages build log and visit the site. A custom domain can wait.

## New post

Copy template.md to _posts/YYYY-MM-DD-short-title.md. Change the date in the filename and replace the example title, summary, tags and body. Use categories: [Labs], [Apprenticeships] or [Blog]. A post can appear in both sections with [Labs, Apprenticeships]. Use updated: YYYY-MM-DD inside the header for revisions. Three or more second-level headings (##) create a contents list. Use fenced code blocks with a language name for highlighting. Commit the file once you want it public.

## Optional services

All integrations are off. Set contact in _config.yml to an alias email if you want a public email link. Set form_url to a public HTTPS form endpoint accepting ordinary HTML POST submissions. Use a provider that accepts messages without an email field. Never use secret keys here. Check provider privacy and retention settings, add the relevant privacy information for readers, and send a test question and comment before sharing. There is no automatic publishing or reply service.

Review messages in your provider inbox. Questions without publication=yes stay private. With consent write an answer as an Apprenticeships post. To display a reviewed comment replace [] in _data/comments.yml with entries like these, quoting each value and using the article path without the domain or baseurl.

    - path: "/posts/lab-notes/"
      text: "The last question helped me plan my next session."

Only include consented public text. Remove identifying details. The site displays approved comments as plain text. The analytics_code option accepts a GoatCounter site code only. Leave it blank to keep tracking off.
