const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MobilityPro | Professional Dashboard</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
        :root { --primary: #4361ee; --secondary: #3a0ca3; --success: #4cc9f0; --info: #4895ef; --warning: #f72585; --light: #f8f9fa; --dark: #212529; --gray: #6c757d; --border: #e9ecef; }
        body { background-color: #f5f7fb; color: var(--dark); display: flex; min-height: 100vh; }
        
        .sidebar { width: 260px; background: linear-gradient(180deg, var(--primary), var(--secondary)); color: white; padding: 20px 0; height: 100vh; position: fixed; box-shadow: 0 0 15px rgba(0, 0, 0, 0.1); }
        .logo { display: flex; align-items: center; padding: 0 20px 20px; border-bottom: 1px solid rgba(255, 255, 255, 0.1); margin-bottom: 20px; }
        .logo i { font-size: 28px; margin-right: 10px; }
        .logo h1 { font-size: 22px; font-weight: 700; }
        .nav-links { list-style: none; padding: 0 15px; }
        .nav-links li { margin-bottom: 8px; }
        .nav-links a { display: flex; align-items: center; padding: 12px 15px; color: rgba(255, 255, 255, 0.85); text-decoration: none; border-radius: 8px; transition: all 0.3s ease; }
        .nav-links a:hover, .nav-links a.active { background: rgba(255, 255, 255, 0.1); color: white; }
        .nav-links i { margin-right: 12px; font-size: 18px; width: 20px; text-align: center; }
        
        .main-content { flex: 1; margin-left: 260px; padding: 25px; }
        .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; }
        .header h2 { font-size: 24px; font-weight: 600; color: var(--dark); }
        .user-profile { display: flex; align-items: center; gap: 15px; }
        .user-img { width: 45px; height: 45px; border-radius: 50%; background-color: var(--primary); display: flex; align-items: center; justify-content: center; color: white; font-weight: 600; font-size: 18px; }
        
        .stats-container { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; margin-bottom: 30px; }
        .stat-card { background: white; border-radius: 12px; padding: 20px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05); display: flex; align-items: center; transition: transform 0.3s ease; }
        .stat-card:hover { transform: translateY(-5px); }
        .stat-icon { width: 60px; height: 60px; border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-right: 15px; font-size: 24px; }
        .stat-card:nth-child(1) .stat-icon { background: rgba(67, 97, 238, 0.15); color: var(--primary); }
        .stat-card:nth-child(2) .stat-icon { background: rgba(76, 201, 240, 0.15); color: var(--success); }
        .stat-card:nth-child(3) .stat-icon { background: rgba(247, 37, 133, 0.15); color: var(--warning); }
        .stat-card:nth-child(4) .stat-icon { background: rgba(72, 149, 239, 0.15); color: var(--info); }
        .stat-info h3 { font-size: 28px; font-weight: 700; margin-bottom: 5px; }
        .stat-info p { color: var(--gray); font-size: 14px; }
        
        .table-container { background: white; border-radius: 12px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05); overflow: hidden; }
        .table-header { padding: 20px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
        .table-header h3 { font-size: 18px; font-weight: 600; }
        .table-actions { display: flex; gap: 10px; }
        .btn { padding: 8px 16px; border-radius: 6px; border: none; font-weight: 500; cursor: pointer; transition: all 0.3s ease; display: flex; align-items: center; gap: 6px; }
        .btn-primary { background: var(--primary); color: white; }
        .btn-outline { background: transparent; border: 1px solid var(--border); color: var(--dark); }
        .btn:hover { opacity: 0.9; transform: translateY(-2px); }
        
        table { width: 100%; border-collapse: collapse; }
        thead { background: #f8f9fa; }
        th { padding: 15px 20px; text-align: left; font-weight: 600; color: var(--gray); font-size: 14px; border-bottom: 1px solid var(--border); }
        td { padding: 15px 20px; border-bottom: 1px solid var(--border); }
        tr:last-child td { border-bottom: none; }
        .candidate-avatar { width: 40px; height: 40px; border-radius: 50%; background: var(--primary); color: white; display: flex; align-items: center; justify-content: center; font-weight: 600; margin-right: 10px; }
        .candidate-info { display: flex; align-items: center; }
        .candidate-name { font-weight: 600; margin-bottom: 3px; }
        .candidate-position { font-size: 13px; color: var(--gray); }
        .status { padding: 6px 12px; border-radius: 20px; font-size: 12px; font-weight: 500; }
        .status-active { background: rgba(76, 201, 240, 0.15); color: var(--success); }
        .status-interview { background: rgba(247, 37, 133, 0.15); color: var(--warning); }
        .status-onhold { background: rgba(108, 117, 125, 0.15); color: var(--gray); }
        .status-screening { background: rgba(255, 193, 7, 0.15); color: #ffc107; }
        .last-update { color: var(--gray); font-size: 14px; }
        .view-btn { color: var(--primary); text-decoration: none; font-weight: 500; font-size: 14px; }
        .view-btn:hover { text-decoration: underline; }
        
        @media (max-width: 992px) {
            .sidebar { width: 80px; }
            .logo h1, .nav-links span { display: none; }
            .logo { justify-content: center; padding: 0 10px 20px; }
            .logo i { margin-right: 0; }
            .nav-links a { justify-content: center; padding: 15px; }
            .nav-links i { margin-right: 0; font-size: 20px; }
            .main-content { margin-left: 80px; }
        }
        @media (max-width: 768px) {
            .stats-container { grid-template-columns: 1fr; }
            .table-header { flex-direction: column; align-items: flex-start; gap: 15px; }
            .table-actions { width: 100%; justify-content: space-between; }
            .btn { flex: 1; justify-content: center; }
        }
    </style>
</head>
<body>
    <div class="sidebar">
        <div class="logo">
            <i class="fas fa-user-tie"></i>
            <h1>MobilityPro</h1>
        </div>
        <ul class="nav-links">
            <li><a href="#" class="active"><i class="fas fa-th-large"></i> <span>Dashboard</span></a></li>
            <li><a href="#"><i class="fas fa-users"></i> <span>Candidates</span></a></li>
            <li><a href="#"><i class="fas fa-briefcase"></i> <span>Jobs</span></a></li>
            <li><a href="#"><i class="fas fa-calendar-alt"></i> <span>Calendar</span></a></li>
            <li><a href="#"><i class="fas fa-chart-bar"></i> <span>Reports</span></a></li>
            <li><a href="#"><i class="fas fa-cog"></i> <span>Settings</span></a></li>
        </ul>
    </div>

    <div class="main-content">
        <div class="header">
            <h2>Professional Recruiter Dashboard</h2>
            <div class="user-profile">
                <div class="user-img">JD</div>
                <div>
                    <div style="font-weight: 600;">John Doe</div>
                    <div style="font-size: 13px; color: var(--gray);">Senior Recruiter</div>
                </div>
            </div>
        </div>

        <div class="stats-container">
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-users"></i></div>
                <div class="stat-info"><h3>142</h3><p>Active Candidates</p></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-briefcase"></i></div>
                <div class="stat-info"><h3>24</h3><p>Open Positions</p></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-tasks"></i></div>
                <div class="stat-info"><h3>38</h3><p>In Process</p></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-chart-line"></i></div>
                <div class="stat-info"><h3>12</h3><p>Placements This Month</p></div>
            </div>
        </div>

        <div class="table-container">
            <div class="table-header">
                <h3>Recent Candidates</h3>
                <div class="table-actions">
                    <button class="btn btn-outline"><i class="fas fa-filter"></i> Filter</button>
                    <button class="btn btn-primary"><i class="fas fa-plus"></i> Add Candidate</button>
                </div>
            </div>
            <table>
                <thead>
                    <tr><th>Candidate</th><th>Position</th><th>Status</th><th>Last Update</th><th>Action</th></tr>
                </thead>
                <tbody>
                    <tr>
                        <td><div class="candidate-info"><div class="candidate-avatar">SR</div><div><div class="candidate-name">Sarah Rodriguez</div><div class="candidate-position">Software Engineer</div></div></div></td>
                        <td>Senior Developer</td><td><span class="status status-active">Active</span></td><td class="last-update">Today, 09:24 AM</td><td><a href="#" class="view-btn">View</a></td>
                    </tr>
                    <tr>
                        <td><div class="candidate-info"><div class="candidate-avatar">MJ</div><div><div class="candidate-name">Michael Johnson</div><div class="candidate-position">Product Manager</div></div></div></td>
                        <td>Product Lead</td><td><span class="status status-interview">Interview</span></td><td class="last-update">Yesterday, 03:45 PM</td><td><a href="#" class="view-btn">View</a></td>
                    </tr>
                    <tr>
                        <td><div class="candidate-info"><div class="candidate-avatar">EC</div><div><div class="candidate-name">Emma Chen</div><div class="candidate-position">Data Scientist</div></div></div></td>
                        <td>Data Analyst</td><td><span class="status status-active">Active</span></td><td class="last-update">Yesterday, 11:20 AM</td><td><a href="#" class="view-btn">View</a></td>
                    </tr>
                    <tr>
                        <td><div class="candidate-info"><div class="candidate-avatar">DW</div><div><div class="candidate-name">David Wilson</div><div class="candidate-position">UX Designer</div></div></div></td>
                        <td>UI/UX Designer</td><td><span class="status status-onhold">On Hold</span></td><td class="last-update">Oct. 12, 2023</td><td><a href="#" class="view-btn">View</a></td>
                    </tr>
                    <tr>
                        <td><div class="candidate-info"><div class="candidate-avatar">LP</div><div><div class="candidate-name">Lisa Parker</div><div class="candidate-position">Marketing Specialist</div></div></div></td>
                        <td>Marketing Manager</td><td><span class="status status-screening">Screening</span></td><td class="last-update">Oct. 10, 2023</td><td><a href="#" class="view-btn">View</a></td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <script>
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', function(e) {
                document.querySelectorAll('.nav-links a').forEach(item => item.classList.remove('active'));
                this.classList.add('active');
            });
        });
        
        document.querySelectorAll('.stat-card').forEach(card => {
            card.addEventListener('mouseenter', function() { this.style.transform = 'translateY(-5px)'; });
            card.addEventListener('mouseleave', function() { this.style.transform = 'translateY(0)'; });
        });

        setInterval(() => {
            const timeElement = document.querySelector('.last-update');
            if (timeElement && timeElement.textContent.includes('Today')) {
                const now = new Date();
                timeElement.textContent = 'Today, ' + now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            }
        }, 60000);
    </script>
</body>
</html>
  `);
});

app.listen(PORT, () => {
  console.log(`🚀 Professional Dashboard running at: http://localhost:${PORT}`);
});