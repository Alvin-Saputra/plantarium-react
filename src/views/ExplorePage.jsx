import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import CustomSlider from '../components/CustomSlider';
import { getPlantList } from '../service/plant-service';
import PlantCard from '../components/PlantCard';
import Toggle from '../components/Toggle';

export default function ExplorePage() {

  const [wateringLevel, setWateringLevel] = useState(0);
  const [sunlightLevel, setSunlightLevel] = useState(0);
  const [isIndoor, setIsIndoor] = useState(false);

  const [plantData, setPlantData] = useState(null);
  const [isSearch, setIsSearch] = useState(null);
  const [hasSearch, setHasSearch] = useState(null);


  const wateringFreqLabels = [
    { value: 0, label: 'None' },
    { value: 1, label: 'Minimum' },
    { value: 2, label: 'Average' },
    { value: 3, label: 'Frequent' },
  ];

  const sunlightLabels = [
    { value: 0, label: 'Full Shade' },
    { value: 1, label: 'Shade' },
    { value: 2, label: 'Sun-Part Shade' },
    { value: 3, label: 'Full Sun' },
  ];

  const wateringApiValues = [
    'none',      // index 0
    'minimum',   // index 1
    'average',   // index 2
    'frequent'   // index 3
  ];

  const sunlightApiValues = [
    'full_shade',     // index 0
    'part_shade',     // index 1
    'sun_part_shade', // index 2
    'full_sun'        // index 3
  ];

  const handleSearch = async () => {
    setHasSearch(true);
    setPlantData(null);
    const wateringQuery = wateringApiValues[wateringLevel];
    const sunlightQuery = sunlightApiValues[sunlightLevel];
    let indoorQuery = isIndoor;

    try {
      setIsSearch(true);
      const response = await getPlantList(indoorQuery, wateringQuery, sunlightQuery);
      // Format data menggunakan Model yang sudah Anda buat
      setPlantData(response);

    } catch (error) {
      console.error("Gagal mengambil data tanaman:", error);
      alert("Terjadi Kesalahan.");
    }
    finally {
      setIsSearch(false);
    }

  }

  const renderPlantContent = () => {
    if (!hasSearch && !isSearch) {
      return (
        <div className="flex flex-col justify-center items-center h-full min-h-[500px]">
          <Typography variant="h6" color="text.secondary">
            Silahkan atur filter dan klik Cari Tanaman
          </Typography>
        </div>
      );
    }

    if (isSearch) {
      return (
        <div className="flex flex-col justify-center items-center h-full min-h-[500px]">
          <Typography>Mencari Tanaman...</Typography>
        </div>
      );
    }

    if (!isSearch && hasSearch && (!plantData?.data || plantData.data.length === 0)) {
      return (
        <div className="flex flex-col justify-center items-center h-full min-h-[500px]">
          <Typography>Data tidak ditemukan</Typography>
        </div>
      );
    }

    return (
      <div className="flex flex-col justify-center">
        {plantData?.data?.map((item) => (
          <PlantCard
            key={item.id}
            title={item.common_name}
            scientificName={item.scientific_name?.[0]}
            imageUrl={item.default_image?.medium_url}
            className="mt-8 mb-8"
          />
        ))}
      </div>
    );
  };

  return (
    <div className="flex justify-evenly max-w-7xl mx-auto mt-10 px-4">
      <Grid container spacing={4}>

        <Grid item xs={12} md={4} lg={3}>

          <Card sx={{ maxWidth: 600 }} className="p-8 rounded-2xl sticky top-6 z-10" elevation={4}>

            <CardContent className='mb-6 px-0 pt-0'>
              <Typography gutterBottom className='text-3xl font-bold text-green-800 mb-2'>
                Filter Tanaman
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Sesuaikan preferensi tanaman untuk ruanganmu.
              </Typography>

            </CardContent>
            <div className='flex flex-col gap-6'>
              <CustomSlider label='Kebutuhan Air' min={0} max={3} tickLabel={wateringFreqLabels} onChange={setWateringLevel} value={wateringLevel} > </CustomSlider>
              <CustomSlider label='Intensitas Cahaya' min={0} max={3} tickLabel={sunlightLabels} onChange={setSunlightLevel} value={sunlightLevel}> </CustomSlider>
              <div className="mt-2">
                 <Toggle checked={isIndoor} onChange={setIsIndoor} label="Indoor"></Toggle>
              </div>
            </div>

            <CardActions className="px-0 mt-8">
              <Button size="large" onClick={handleSearch} variant="contained" fullWidth color="success" sx={{ borderRadius: '24px' }}>
                Cari Tanaman
              </Button>
            </CardActions>
          </Card>


        </Grid>


        <Grid item xs={12} md={8} lg={9}>

          {renderPlantContent()}

        </Grid>

      </Grid>
    </div>
  );
}