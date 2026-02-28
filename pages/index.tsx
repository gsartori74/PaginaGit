import React, { useState } from "react";
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const NAV_ITEMS = ["Home", "About", "Contact", "Settings"];

export default function Page() {
  const [status, setStatus] = useState("");
  const [activeNav, setActiveNav] = useState("Home");

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0a" />

 
      <View style={styles.header}>
        <Image
          style={styles.avatar}
          source={require("../assets/foto.jpg")}
        />
        <View style={styles.headerInfo}>
          <Text style={styles.name}>Gabriel Sartori</Text>
          <Text style={styles.handle}>@Gabriel</Text>
        </View>
      </View>


      <TextInput
        style={styles.statusInput}
        placeholder="☺ Definir Status"
        placeholderTextColor="#555"
        value={status}
        onChangeText={setStatus}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

        <View style={styles.card}>
            <Text style={styles.cardLabel}>Bio</Text>
            <Text style={styles.cardText}>
                React / Node / Java / MySQL / Docker
            </Text>
        </View>


        <View style={styles.card}>
          <Text style={styles.cardLabel}>Info</Text>
          <Text style={styles.cardText}>
            {"🌐 www.seusite.com\n"}
            {"📞 (44) 99991-7172\n"}
            {"😎 @Sartori"}
          </Text>
        </View>


        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>25</Text>
            <Text style={styles.statLabel}>Seguidores</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Seguindo</Text>
          </View>
        </View>
      </ScrollView>


      <View style={styles.footer}>
        {NAV_ITEMS.map((item) => (
          <TouchableOpacity
            key={item}
            style={[styles.navBtn, activeNav === item && styles.navBtnActive]}
            onPress={() => setActiveNav(item)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.navText,
                activeNav === item && styles.navTextActive,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#0a0a0a",
    paddingTop: 50,
  },


  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2,
    borderColor: "#ffffff22",
  },
  headerInfo: {
    marginLeft: 16,
  },
  name: {
    fontSize: 20,
    fontWeight: "700",
    color: "#ffffff",
    letterSpacing: 0.3,
  },
  handle: {
    fontSize: 13,
    color: "#666",
    marginTop: 2,
  },


  statusInput: {
    marginHorizontal: 24,
    marginBottom: 20,
    height: 42,
    backgroundColor: "#1a1a1a",
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 14,
    color: "#ffffff",
    borderWidth: 1,
    borderColor: "#2a2a2a",
  },

  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    gap: 14,
  },

  card: {
    backgroundColor: "#141414",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "#242424",
  },
  cardLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#555",
    letterSpacing: 1.2,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  cardText: {
    fontSize: 15,
    color: "#cccccc",
    lineHeight: 22,
  },

  statsRow: {
    flexDirection: "row",
    backgroundColor: "#141414",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#242424",
    overflow: "hidden",
  },
  statBox: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 18,
  },
  statDivider: {
    width: 1,
    backgroundColor: "#242424",
  },
  statNumber: {
    fontSize: 22,
    fontWeight: "700",
    color: "#ffffff",
  },
  statLabel: {
    fontSize: 12,
    color: "#555",
    marginTop: 4,
  },

  footer: {
    flexDirection: "row",
    backgroundColor: "#111111",
    borderTopWidth: 1,
    borderTopColor: "#222222",
    paddingVertical: 12,
    paddingHorizontal: 8,
    paddingBottom: 28,
  },
  navBtn: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 6,
    borderRadius: 8,
  },
  navBtnActive: {
    backgroundColor: "#1e1e1e",
  },
  navText: {
    fontSize: 13,
    color: "#555",
    fontWeight: "500",
  },
  navTextActive: {
    color: "#ffffff",
  },
});