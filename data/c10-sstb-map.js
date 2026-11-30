// BSEB SST chapters whose topic matches an NCERT chapter reuse the same notes and tests.
// [BSEB chapter no, NCERT chapter no]
[[1,1],[4,2],[5,4],[7,3],[8,5],[9,6],[11,8],[12,7],[13,10],[15,9],[16,11],[17,12],[29,13],[30,14],[31,16],[32,17],[34,18],[36,20],[38,19],[39,21],[40,22]].forEach(([b,n])=>{if(CH['10-sst-'+n])CH['10-sstb-'+b]=CH['10-sst-'+n]});
