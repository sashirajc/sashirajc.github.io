try {
  require(`dotenv`).config({
    path: `.env`,
  })
} catch (e) {
  // dotenv optional if environment variables are injected directly
}

module.exports = {
  siteMetadata: {
    // You can overwrite values here that are used for the SEO component
    // You can also add new values here to query them like usual
    // See all options: https://github.com/LekoArts/gatsby-themes/blob/main/themes/gatsby-theme-minimal-blog/gatsby-config.js
    siteTitle: `Sashiraj Chandrasekaran`,
    siteTitleAlt: `Sashiraj Chandrasekaran`,
    siteHeadline: `Thoughts on code, travel and history`,
    siteUrl: `https://sashirajc.github.io`,
    siteDescription: `Personal blog of Sashiraj Chandrasekaran. Opinions are my own.`,
    siteLanguage: `en`,
    siteImage: `/banner.jpg`,
    author: `@sashalex91`,
  },
  plugins: [
    process.env.GTA && {
      resolve: `gatsby-plugin-gtag`,
      options: {
        trackingId: process.env.GTA,
        gtagConfig: {
          anonymize_ip: true,
          cookie_expires: 0,
          send_page_view: true,
        },
        pluginConfig: {
          head: false,
          respectDNT: false,
          exclude: [],
        },
      },
    },
    {
      resolve: `@lekoarts/gatsby-theme-minimal-blog`,
      // See the theme's README for all available options
      options: {
        navigation: [
          {
            title: `Blog`,
            slug: `/blog`,
          },
          {
            title: `About`,
            slug: `/about`,
          },
          {
            title: `Tags`,
            slug: `/tags`,
          },
        ],
        externalLinks: [
          {
            name: `Twitter`,
            url: `https://twitter.com/sashalex91`,
          },
          {
            name: `LinkedIn`,
            url: `https://www.linkedin.com/in/sashirajc/`,
          },
          {
            name: `StackOverflow`,
            url: `https://stackoverflow.com/users/6279370/sashi?tab=profile`,
          },
          {
            name: `GitHub`,
            url: `https://github.com/sashirajc`,
          },
          {
            name: `Email`,
            url: `mailto:sashirajc@gmail.com`,
          },
        ],
      },
    },
    {
      resolve: `gatsby-omni-font-loader`,
      options: {
        enableListener: true,
        preconnect: [
          `https://fonts.googleapis.com`,
          `https://fonts.gstatic.com`,
        ],
        web: [
          {
            name: `IBM Plex Sans`,
            file: `https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&display=swap`,
          },
        ],
      },
    },
    `gatsby-plugin-sitemap`,
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Sashiraj Chandrasekaran`,
        short_name: `sashirajc`,
        description: `Personal blog of Sashiraj Chandrasekaran. Opinions are my own.`,
        start_url: `/`,
        background_color: `#fff`,
        theme_color: `#6B46C1`,
        display: `standalone`,
        icons: [
          {
            src: `/android-chrome-192x192.png`,
            sizes: `192x192`,
            type: `image/png`,
          },
          {
            src: `/android-chrome-512x512.png`,
            sizes: `512x512`,
            type: `image/png`,
          },
        ],
      },
    },
    {
      resolve: `gatsby-plugin-feed`,
      options: {
        query: `
          {
            site {
              siteMetadata {
                title: siteTitle
                description: siteDescription
                siteUrl
                site_url: siteUrl
              }
            }
          }
        `,
        feeds: [
          {
            serialize: ({ query: { site, allPost } }) =>
              allPost.nodes.map((post) => {
                const url = site.siteMetadata.siteUrl + post.slug
                const content = `<p>${post.excerpt}</p><div style="margin-top: 50px; font-style: italic;"><strong><a href="${url}">Keep reading</a>.</strong></div><br /> <br />`

                return {
                  title: post.title,
                  date: post.date,
                  excerpt: post.excerpt,
                  url,
                  guid: url,
                  custom_elements: [{ "content:encoded": content }],
                }
              }),
            query: `
              {
                allPost(sort: { fields: date, order: DESC }) {
                  nodes {
                    title
                    date(formatString: "MMMM D, YYYY")
                    excerpt
                    slug
                  }
                }
              }
            `,
            output: `rss.xml`,
            title: `Sashiraj Chandrasekaran`,
          },
        ],
      },
    },
    {
      resolve: `gatsby-plugin-disqus`,
      options: {
        shortname: `sashirajc-github-io`,
      },
    },
  ].filter(Boolean),
}
