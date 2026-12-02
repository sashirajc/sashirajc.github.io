import * as React from "react"

// eslint-disable-next-line @typescript-eslint/no-var-requires
const Layout = require("@lekoarts/gatsby-theme-minimal-blog/src/components/layout").default

const NotFound = () => (
  <Layout>
    <h1>404 - Page Not Found</h1>
    <p>Unfortunately we couldn&apos;t find what you were looking for :(</p>
  </Layout>
)

export default NotFound
