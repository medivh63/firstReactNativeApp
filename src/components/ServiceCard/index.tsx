import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

interface ServiceCardProps {
  title: string;
  image: string;
  isViewMore?: boolean;
  size: number;
}

const ServiceCard = ({ title, image, isViewMore, size }: ServiceCardProps) => {
  if (isViewMore) {
    return (
      <TouchableOpacity 
        style={[
          styles.container, 
          styles.viewMoreContainer,
          { width: size, height: size }
        ]}
      >
        <Text style={[styles.viewMoreText, { fontSize: size * 0.15 }]}>{title}</Text>
        <Text style={styles.viewMoreArrow}>→</Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity style={[styles.container, { width: size, height: size }]}>
      <Image source={{ uri: image }} style={styles.image} />
      <Text style={[styles.title, { fontSize: size * 0.12 }]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  title: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    right: 8,
    color: '#fff',
    fontWeight: 'bold',
  },
  viewMoreContainer: {
    backgroundColor: '#f0f4f8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewMoreText: {
    fontWeight: '600',
    color: '#0066ff',
    textAlign: 'center',
  },
  viewMoreArrow: {
    fontSize: 20,
    color: '#0066ff',
    marginTop: 8,
  },
});

export default ServiceCard;
