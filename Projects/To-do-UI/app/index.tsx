import { FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import Colors from '@/constants/Colors';
import { StatusBar } from 'expo-status-bar';
import { FilterOptions, TASKS } from '@/constants/tasks';
import Header from '@/components/Header';
import DataSelector from '@/components/DataSelector';
import FilterTabs from '@/components/FilterTabs';
import TaskCard from '@/components/TaskCard';

const index = () => {
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = useState<FilterOptions>("All")
  return (
    <View style={[styles.container,{
      paddingTop: insets.top,
    }]}>
      <StatusBar style='light' />
      <FlatList
      data={TASKS}
      keyExtractor={(item)=> item.id}
      renderItem={({item})=> <TaskCard task={item} />}
      ListHeaderComponent={
        <>
        {/* Header */} 
        <Header />
        {/* DataSelector */} 
        <DataSelector />
        {/* FiltersTabs */} 
        <FilterTabs selected={activeFilter} onselect={setActiveFilter} />
        </>
      }
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
      />
    </View>
  )
}

export default index

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor: Colors.background,
  },
  list:{
    paddingBottom:24
  }
})
