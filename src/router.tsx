import { createRouter } from '@tanstack/react-router'

// Import the generated route tree
import { routeTree } from './routeTree.gen'

// Create a new router instance
export const getRouter = () => {
  return createRouter({
    basepath: '/app',
    routeTree,
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  })
}
