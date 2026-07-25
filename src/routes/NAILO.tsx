import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/NAILO')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/NAILO"!</div>
}
