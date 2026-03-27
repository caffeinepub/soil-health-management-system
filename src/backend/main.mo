import Array "mo:base/Array";
import Time "mo:base/Time";
import Nat "mo:base/Nat";
import Int "mo:base/Int";
import Text "mo:base/Text";
import Float "mo:base/Float";

actor SoilHealthSystem {

  type Field = {
    id: Nat;
    name: Text;
    location: Text;
    area: Float;
    cropType: Text;
    createdAt: Int;
  };

  type SoilData = {
    id: Nat;
    fieldId: Nat;
    ph: Float;
    nitrogen: Float;
    phosphorus: Float;
    potassium: Float;
    organicMatter: Float;
    moisture: Float;
    recordedAt: Int;
    notes: Text;
  };

  type Alert = {
    id: Nat;
    fieldId: Nat;
    alertType: Text;
    severity: Text;
    message: Text;
    resolved: Bool;
    createdAt: Int;
  };

  type Task = {
    id: Nat;
    fieldId: Nat;
    title: Text;
    description: Text;
    dueDate: Text;
    completed: Bool;
    createdAt: Int;
  };

  type CropRecommendation = {
    id: Nat;
    fieldId: Nat;
    cropName: Text;
    action: Text;
    nRecommendation: Float;
    pRecommendation: Float;
    kRecommendation: Float;
    createdAt: Int;
  };

  type Activity = {
    id: Nat;
    description: Text;
    createdAt: Int;
  };

  type DashboardStats = {
    totalFields: Nat;
    avgHealthScore: Float;
    activeAlerts: Nat;
    lastUpdated: Int;
  };

  var fields : [Field] = [
    { id=1; name="Field A"; location="North Block"; area=4.5; cropType="Wheat"; createdAt=1700000000 },
    { id=2; name="Field B"; location="East Block"; area=3.2; cropType="Maize"; createdAt=1700000100 },
    { id=3; name="Field C"; location="South Block"; area=5.8; cropType="Soybean"; createdAt=1700000200 },
    { id=4; name="Field D"; location="West Block"; area=2.1; cropType="Rice"; createdAt=1700000300 }
  ];
  var nextFieldId : Nat = 5;

  var soilData : [SoilData] = [
    { id=1; fieldId=1; ph=6.5; nitrogen=42.0; phosphorus=28.0; potassium=185.0; organicMatter=3.2; moisture=24.0; recordedAt=1700000400; notes="Good condition" },
    { id=2; fieldId=2; ph=5.8; nitrogen=31.0; phosphorus=19.0; potassium=142.0; organicMatter=2.1; moisture=18.0; recordedAt=1700000500; notes="Low nitrogen" },
    { id=3; fieldId=3; ph=7.1; nitrogen=55.0; phosphorus=35.0; potassium=210.0; organicMatter=4.0; moisture=28.0; recordedAt=1700000600; notes="Excellent" },
    { id=4; fieldId=4; ph=6.0; nitrogen=38.0; phosphorus=22.0; potassium=160.0; organicMatter=2.8; moisture=32.0; recordedAt=1700000700; notes="Normal" }
  ];
  var nextSoilId : Nat = 5;

  var alerts : [Alert] = [
    { id=1; fieldId=2; alertType="Low Nitrogen"; severity="high"; message="Nitrogen levels critically low in Field B"; resolved=false; createdAt=1700000800 },
    { id=2; fieldId=2; alertType="pH Imbalance"; severity="medium"; message="Soil pH below optimal range in Field B"; resolved=false; createdAt=1700000900 },
    { id=3; fieldId=4; alertType="Moisture Issue"; severity="low"; message="Excess moisture detected in Field D"; resolved=false; createdAt=1700001000 }
  ];
  var nextAlertId : Nat = 4;

  var tasks : [Task] = [
    { id=1; fieldId=1; title="Apply fertilizer"; description="Apply NPK fertilizer to Field A"; dueDate="2026-03-28"; completed=false; createdAt=1700001100 },
    { id=2; fieldId=2; title="Soil re-test"; description="Re-test soil after nitrogen treatment"; dueDate="2026-03-30"; completed=false; createdAt=1700001200 },
    { id=3; fieldId=3; title="Irrigation check"; description="Verify drip irrigation system"; dueDate="2026-04-02"; completed=true; createdAt=1700001300 }
  ];
  var nextTaskId : Nat = 4;

  var recommendations : [CropRecommendation] = [
    { id=1; fieldId=2; cropName="Maize"; action="Add nitrogen-rich fertilizer before next planting"; nRecommendation=60.0; pRecommendation=25.0; kRecommendation=150.0; createdAt=1700001400 },
    { id=2; fieldId=1; cropName="Wheat"; action="Maintain current fertilization schedule"; nRecommendation=45.0; pRecommendation=30.0; kRecommendation=190.0; createdAt=1700001500 }
  ];
  var nextRecId : Nat = 3;

  var activities : [Activity] = [
    { id=1; description="Soil test recorded for Field A"; createdAt=1700001600 },
    { id=2; description="Alert raised for Field B - Low Nitrogen"; createdAt=1700001700 },
    { id=3; description="Field C added to system"; createdAt=1700001800 },
    { id=4; description="Task completed: Irrigation check on Field C"; createdAt=1700001900 }
  ];
  var nextActivityId : Nat = 5;

  // Fields
  public query func getFields() : async [Field] { fields };

  public func addField(name: Text, location: Text, area: Float, cropType: Text) : async Field {
    let f : Field = { id=nextFieldId; name; location; area; cropType; createdAt=Time.now() };
    fields := Array.append(fields, [f]);
    nextFieldId += 1;
    let act : Activity = { id=nextActivityId; description="Field " # name # " added to system"; createdAt=Time.now() };
    activities := Array.append(activities, [act]);
    nextActivityId += 1;
    f
  };

  public func deleteField(id: Nat) : async Bool {
    let before = fields.size();
    fields := Array.filter(fields, func(f: Field) : Bool { f.id != id });
    fields.size() < before
  };

  // Soil Data
  public query func getSoilData() : async [SoilData] { soilData };

  public query func getSoilDataByField(fieldId: Nat) : async [SoilData] {
    Array.filter(soilData, func(s: SoilData) : Bool { s.fieldId == fieldId })
  };

  public func addSoilData(fieldId: Nat, ph: Float, nitrogen: Float, phosphorus: Float, potassium: Float, organicMatter: Float, moisture: Float, notes: Text) : async SoilData {
    let s : SoilData = { id=nextSoilId; fieldId; ph; nitrogen; phosphorus; potassium; organicMatter; moisture; recordedAt=Time.now(); notes };
    soilData := Array.append(soilData, [s]);
    nextSoilId += 1;
    let act : Activity = { id=nextActivityId; description="Soil data recorded for field #" # Nat.toText(fieldId); createdAt=Time.now() };
    activities := Array.append(activities, [act]);
    nextActivityId += 1;
    s
  };

  // Health score per field (0-100)
  public query func getHealthScore(fieldId: Nat) : async Float {
    let data = Array.filter(soilData, func(s: SoilData) : Bool { s.fieldId == fieldId });
    if (data.size() == 0) return 50.0;
    let latest = data[data.size() - 1];
    var score : Float = 0.0;
    // pH score (ideal 6.0-7.0)
    if (latest.ph >= 6.0 and latest.ph <= 7.0) score += 25.0
    else if (latest.ph >= 5.5 and latest.ph < 6.0) score += 15.0
    else score += 5.0;
    // Nitrogen (ideal 40-60)
    if (latest.nitrogen >= 40.0 and latest.nitrogen <= 60.0) score += 25.0
    else if (latest.nitrogen >= 30.0) score += 15.0
    else score += 5.0;
    // Phosphorus (ideal 25-40)
    if (latest.phosphorus >= 25.0 and latest.phosphorus <= 40.0) score += 25.0
    else if (latest.phosphorus >= 15.0) score += 15.0
    else score += 5.0;
    // Moisture (ideal 20-30)
    if (latest.moisture >= 20.0 and latest.moisture <= 30.0) score += 25.0
    else if (latest.moisture >= 15.0) score += 15.0
    else score += 5.0;
    score
  };

  // Alerts
  public query func getAlerts() : async [Alert] { alerts };

  public func addAlert(fieldId: Nat, alertType: Text, severity: Text, message: Text) : async Alert {
    let a : Alert = { id=nextAlertId; fieldId; alertType; severity; message; resolved=false; createdAt=Time.now() };
    alerts := Array.append(alerts, [a]);
    nextAlertId += 1;
    a
  };

  public func resolveAlert(id: Nat) : async Bool {
    var found = false;
    alerts := Array.map(alerts, func(a: Alert) : Alert {
      if (a.id == id) { found := true; { id=a.id; fieldId=a.fieldId; alertType=a.alertType; severity=a.severity; message=a.message; resolved=true; createdAt=a.createdAt } }
      else a
    });
    found
  };

  // Tasks
  public query func getTasks() : async [Task] { tasks };

  public func addTask(fieldId: Nat, title: Text, description: Text, dueDate: Text) : async Task {
    let t : Task = { id=nextTaskId; fieldId; title; description; dueDate; completed=false; createdAt=Time.now() };
    tasks := Array.append(tasks, [t]);
    nextTaskId += 1;
    t
  };

  public func completeTask(id: Nat) : async Bool {
    var found = false;
    tasks := Array.map(tasks, func(t: Task) : Task {
      if (t.id == id) { found := true; { id=t.id; fieldId=t.fieldId; title=t.title; description=t.description; dueDate=t.dueDate; completed=true; createdAt=t.createdAt } }
      else t
    });
    if (found) {
      let act : Activity = { id=nextActivityId; description="Task completed"; createdAt=Time.now() };
      activities := Array.append(activities, [act]);
      nextActivityId += 1;
    };
    found
  };

  // Recommendations
  public query func getRecommendations() : async [CropRecommendation] { recommendations };

  public func addRecommendation(fieldId: Nat, cropName: Text, action: Text, n: Float, p: Float, k: Float) : async CropRecommendation {
    let r : CropRecommendation = { id=nextRecId; fieldId; cropName; action; nRecommendation=n; pRecommendation=p; kRecommendation=k; createdAt=Time.now() };
    recommendations := Array.append(recommendations, [r]);
    nextRecId += 1;
    r
  };

  // Activities
  public query func getActivities() : async [Activity] { activities };

  // Dashboard Stats
  public query func getDashboardStats() : async DashboardStats {
    let totalFields = fields.size();
    let activeAlerts = Array.filter(alerts, func(a: Alert) : Bool { not a.resolved }).size();
    var totalScore : Float = 0.0;
    for (f in fields.vals()) {
      let data = Array.filter(soilData, func(s: SoilData) : Bool { s.fieldId == f.id });
      if (data.size() > 0) {
        let latest = data[data.size() - 1];
        var score : Float = 0.0;
        if (latest.ph >= 6.0 and latest.ph <= 7.0) score += 25.0 else if (latest.ph >= 5.5) score += 15.0 else score += 5.0;
        if (latest.nitrogen >= 40.0 and latest.nitrogen <= 60.0) score += 25.0 else if (latest.nitrogen >= 30.0) score += 15.0 else score += 5.0;
        if (latest.phosphorus >= 25.0 and latest.phosphorus <= 40.0) score += 25.0 else if (latest.phosphorus >= 15.0) score += 15.0 else score += 5.0;
        if (latest.moisture >= 20.0 and latest.moisture <= 30.0) score += 25.0 else if (latest.moisture >= 15.0) score += 15.0 else score += 5.0;
        totalScore += score;
      } else totalScore += 50.0;
    };
    let avg = if (totalFields > 0) totalScore / Float.fromInt(totalFields) else 0.0;
    { totalFields; avgHealthScore=avg; activeAlerts; lastUpdated=Time.now() }
  };
}
