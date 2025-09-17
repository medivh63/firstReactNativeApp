import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface CategoryButtonProps {
  icon: string;
  label: string;
  size: number;
}

const CategoryButton = ({ icon, label, size }: CategoryButtonProps) => {
  return (
    <TouchableOpacity style={[styles.container, { width: size }]}>
      <Text style={[styles.icon, { fontSize: size * 0.4 }]}>{icon}</Text>
      <Text style={[styles.label, { fontSize: size * 0.2 }]}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 16,
  },
  icon: {
    backgroundColor: '#f0f4f8',
    padding: 12,
    borderRadius: 25,
    marginBottom: 8,
  },
  label: {
    textAlign: 'center',
    color: '#333',
  },
});

export default CategoryButton;
