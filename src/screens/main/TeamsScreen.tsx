import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

export const TeamsScreen: React.FC = () => {
  const teams = [
    {
      id: '1',
      name: 'VU Eagles',
      sport: 'Football',
      members: 15,
      maxMembers: 20,
      captain: 'John Doe',
      isJoined: true,
    },
    {
      id: '2',
      name: 'Thunder Bolts',
      sport: 'Basketball',
      members: 8,
      maxMembers: 12,
      captain: 'Jane Smith',
      isJoined: false,
    },
    {
      id: '3',
      name: 'Cricket Champions',
      sport: 'Cricket',
      members: 22,
      maxMembers: 25,
      captain: 'Mike Johnson',
      isJoined: true,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Teams</Text>
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Teams</Text>
          {teams.filter(team => team.isJoined).map((team) => (
            <TouchableOpacity key={team.id} style={styles.teamCard}>
              <View style={styles.teamHeader}>
                <View style={styles.teamInfo}>
                  <Text style={styles.teamName}>{team.name}</Text>
                  <Text style={styles.teamSport}>{team.sport}</Text>
                </View>
                <View style={styles.membersBadge}>
                  <Text style={styles.membersText}>
                    {team.members}/{team.maxMembers}
                  </Text>
                </View>
              </View>
              
              <View style={styles.teamDetails}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailIcon}>👑</Text>
                  <Text style={styles.detailText}>Captain: {team.captain}</Text>
                </View>
              </View>

              <TouchableOpacity style={styles.viewButton}>
                <Text style={styles.viewButtonText}>View Team</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Teams</Text>
          {teams.filter(team => !team.isJoined).map((team) => (
            <TouchableOpacity key={team.id} style={styles.teamCard}>
              <View style={styles.teamHeader}>
                <View style={styles.teamInfo}>
                  <Text style={styles.teamName}>{team.name}</Text>
                  <Text style={styles.teamSport}>{team.sport}</Text>
                </View>
                <View style={styles.membersBadge}>
                  <Text style={styles.membersText}>
                    {team.members}/{team.maxMembers}
                  </Text>
                </View>
              </View>
              
              <View style={styles.teamDetails}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailIcon}>👑</Text>
                  <Text style={styles.detailText}>Captain: {team.captain}</Text>
                </View>
              </View>

              <TouchableOpacity style={styles.joinButton}>
                <Text style={styles.joinButtonText}>Join Team</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  scrollContent: {
    padding: 20,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 15,
  },
  teamCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  teamHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  teamInfo: {
    flex: 1,
  },
  teamName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 4,
  },
  teamSport: {
    fontSize: 14,
    color: '#666666',
  },
  membersBadge: {
    backgroundColor: '#E8F5E8',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  membersText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '500',
  },
  teamDetails: {
    marginBottom: 15,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailIcon: {
    fontSize: 16,
    marginRight: 10,
    width: 20,
  },
  detailText: {
    fontSize: 14,
    color: '#666666',
    flex: 1,
  },
  viewButton: {
    backgroundColor: '#E3F2FD',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  viewButtonText: {
    color: '#1976D2',
    fontSize: 16,
    fontWeight: '600',
  },
  joinButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  joinButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
