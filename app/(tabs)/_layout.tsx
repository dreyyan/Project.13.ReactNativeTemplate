import { Tabs } from 'expo-router'
import React from 'react'

export default function _layout() {
  return (
    <Tabs>
        {/* MAIN */}
        <Tabs.Screen name="index"
            options={{
                title: "Home",
                headerShown: false
            }}/>
    </Tabs>
  )
}