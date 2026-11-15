import Heading from '@/components/heading'
import Tabs from '@/components/tabs'

import WorldData from './components/data'
import WorldTracking from './components/tracking'
import Favs from './components/favs'

const World = () => {
  return (
    <>
      <Heading variant="h1">World</Heading>
      <Tabs
        horizontal
        items={[
          {
            name: 'data',
            label: 'Data',
            contents: WorldData,
          },
          {
            name: 'tracking',
            label: 'Tracking',
            contents: WorldTracking,
          },
          {
            name: 'favs',
            label: 'Favs',
            contents: Favs,
          },
        ]}
      />
    </>
  )
}

export default World
